<?php

namespace App\Http\Controllers\Learner;

use App\Http\Controllers\Controller;
use App\Models\Coupon;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Order;
use App\Payments\ChargeRequest;
use App\Payments\PaymentManager;
use App\Services\ReferralService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function __construct(private readonly PaymentManager $payments, private readonly ReferralService $referrals)
    {
    }

    public function show(Course $course): Response|RedirectResponse
    {
        abort_unless($course->status === 'published', 404);

        if ($course->enrollments()->where('user_id', Auth::id())->exists()) {
            return redirect()->route('learning.index')->with('success', 'You are already enrolled in this course.');
        }

        if (Auth::user()->hasActiveSubscription()) {
            $course->enrollmentFor(Auth::user());

            return redirect()->route('learning.index')->with('success', 'This course is included in your subscription — you\'re enrolled.');
        }

        return Inertia::render('Learner/Checkout', [
            'course' => [
                'title' => $course->title,
                'slug' => $course->slug,
                'fee' => $course->fee,
                'currency' => $course->currency,
                'duration_text' => $course->duration_text,
            ],
            'gateways' => $this->payments->available(),
            'walletBalance' => (float) Auth::user()->wallet_balance,
        ]);
    }

    public function process(Request $request, Course $course): RedirectResponse
    {
        abort_unless($course->status === 'published', 404);

        if ($course->enrollments()->where('user_id', Auth::id())->exists()) {
            return redirect()->route('learning.index');
        }

        $data = $request->validate([
            'gateway' => 'required|string',
            'coupon_code' => 'nullable|string',
            'use_wallet' => 'boolean',
        ]);

        $subtotal = (float) $course->fee;
        $discount = 0;
        $coupon = null;

        if (! empty($data['coupon_code'])) {
            $coupon = Coupon::where('code', $data['coupon_code'])->first();
            if ($coupon && $coupon->isValidFor($course)) {
                $discount = $coupon->apply($subtotal);
            } else {
                return back()->withErrors(['coupon_code' => 'This coupon is invalid or has expired.']);
            }
        }

        $walletApplied = 0;
        if (! empty($data['use_wallet'])) {
            $walletApplied = min((float) Auth::user()->wallet_balance, max(0, $subtotal - $discount));
        }

        $total = max(0, $subtotal - $discount - $walletApplied);

        $order = Order::create([
            'order_number' => 'ORD-'.Str::upper(Str::random(10)),
            'user_id' => Auth::id(),
            'course_id' => $course->id,
            'coupon_id' => $coupon?->id,
            'subtotal' => $subtotal,
            'discount' => $discount + $walletApplied,
            'total' => $total,
            'currency' => $course->currency,
            'gateway' => $data['gateway'],
        ]);

        $result = null;

        if ($total > 0) {
            $gateway = $this->payments->get($data['gateway']);
            $result = $gateway->charge(new ChargeRequest(
                amount: (float) $order->total,
                currency: $order->currency,
                reference: $order->order_number,
                description: $course->title,
            ));

            if (! $result->success) {
                $order->update(['status' => 'failed']);

                return back()->with('error', $result->message ?? 'Payment could not be completed.');
            }

            if ($result->redirectUrl) {
                $order->update(['gateway_reference' => $result->reference]);

                return redirect()->away($result->redirectUrl);
            }
        }

        DB::transaction(function () use ($order, $course, $coupon, $result, $walletApplied) {
            $order->update([
                'status' => 'paid',
                'gateway_reference' => $result?->reference ?? $order->order_number,
                'paid_at' => now(),
            ]);

            $accessExpiresAt = $course->access_period_type === 'fixed' && $course->access_period_days
                ? now()->addDays($course->access_period_days)
                : null;

            Enrollment::updateOrCreate(
                ['user_id' => $order->user_id, 'course_id' => $course->id],
                ['status' => 'active', 'source' => 'self', 'enrolled_at' => now(), 'access_expires_at' => $accessExpiresAt]
            );

            $coupon?->increment('used_count');

            if ($walletApplied > 0) {
                Auth::user()->decrement('wallet_balance', $walletApplied);
            }
        });

        $this->referrals->rewardFirstPayment(Auth::user()->fresh(), "Course purchase: {$course->title}");

        return redirect()->route('checkout.receipt', $order->id);
    }

    public function receipt(Order $order): Response
    {
        abort_unless($order->user_id === Auth::id(), 403);

        return Inertia::render('Learner/Receipt', [
            'order' => [
                'order_number' => $order->order_number,
                'total' => $order->total,
                'currency' => $order->currency,
                'status' => $order->status,
                'paid_at' => $order->paid_at?->toDateTimeString(),
                'course' => ['title' => $order->course->title, 'slug' => $order->course->slug],
            ],
        ]);
    }
}
