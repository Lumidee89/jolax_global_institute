<?php

namespace App\Http\Controllers\Learner;

use App\Http\Controllers\Controller;
use App\Models\PlatformSetting;
use App\Models\Subscription;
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

class SubscriptionController extends Controller
{
    public function __construct(private readonly PaymentManager $payments)
    {
    }

    public function show(): Response
    {
        $settings = PlatformSetting::current();
        $user = Auth::user();
        $active = $user?->subscriptions()->where('current_period_end', '>', now())->latest('current_period_end')->first();

        return Inertia::render('Learner/Subscription/Checkout', [
            'monthlyPrice' => (float) $settings->subscription_monthly_price,
            'yearlyPrice' => (float) $settings->subscription_yearly_price,
            'subscriptionsEnabled' => $settings->subscriptions_enabled,
            'walletBalance' => $user ? (float) $user->wallet_balance : 0,
            'gateways' => $user ? $this->payments->available() : [],
            'activeSubscription' => $active ? [
                'plan' => $active->plan,
                'current_period_end' => $active->current_period_end->toDateString(),
            ] : null,
        ]);
    }

    public function process(Request $request, ReferralService $referrals): RedirectResponse
    {
        $settings = PlatformSetting::current();
        abort_unless($settings->subscriptions_enabled, 404);

        $data = $request->validate([
            'plan' => 'required|in:monthly,yearly',
            'gateway' => 'required|string',
            'use_wallet' => 'boolean',
        ]);

        $user = Auth::user();
        $price = $data['plan'] === 'monthly' ? (float) $settings->subscription_monthly_price : (float) $settings->subscription_yearly_price;

        $walletApplied = 0;
        if (! empty($data['use_wallet'])) {
            $walletApplied = min((float) $user->wallet_balance, $price);
        }
        $total = max(0, $price - $walletApplied);

        $reference = 'SUB-'.Str::upper(Str::random(10));
        $result = null;

        if ($total > 0) {
            $gateway = $this->payments->get($data['gateway']);
            $result = $gateway->charge(new ChargeRequest(
                amount: $total,
                currency: 'USD',
                reference: $reference,
                description: ucfirst($data['plan']).' subscription',
            ));

            if (! $result->success) {
                return back()->with('error', $result->message ?? 'Payment could not be completed.');
            }

            if ($result->redirectUrl) {
                return redirect()->away($result->redirectUrl);
            }
        }

        DB::transaction(function () use ($user, $data, $price, $walletApplied, $reference, $result) {
            if ($walletApplied > 0) {
                $user->decrement('wallet_balance', $walletApplied);
            }

            $existing = $user->subscriptions()->where('current_period_end', '>', now())->latest('current_period_end')->first();
            $base = $existing?->current_period_end ?? now();
            $periodEnd = $data['plan'] === 'monthly' ? $base->copy()->addMonth() : $base->copy()->addYear();

            Subscription::create([
                'user_id' => $user->id,
                'plan' => $data['plan'],
                'amount' => $price,
                'currency' => 'USD',
                'started_at' => now(),
                'current_period_end' => $periodEnd,
                'status' => 'active',
                'gateway' => $data['gateway'],
                'gateway_reference' => $result?->reference ?? $reference,
            ]);
        });

        $referrals->rewardFirstPayment($user->fresh(), ucfirst($data['plan']).' subscription');

        return redirect()->route('subscription.show')->with('success', 'Subscription activated — every published course is now unlocked.');
    }

    public function cancel(): RedirectResponse
    {
        Auth::user()->subscriptions()->where('current_period_end', '>', now())->update(['status' => 'canceled', 'canceled_at' => now()]);

        return back()->with('success', 'Auto-renewal cancelled. Your access continues until the current period ends.');
    }
}
