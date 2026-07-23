<?php

namespace App\Http\Controllers\Learner;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\EventRegistration;
use App\Payments\ChargeRequest;
use App\Payments\PaymentManager;
use App\Services\ReferralService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class EventRegistrationController extends Controller
{
    public function __construct(private readonly PaymentManager $payments, private readonly ReferralService $referrals)
    {
    }

    public function store(Event $event): RedirectResponse
    {
        abort_unless($event->status === 'published', 404);

        if ($event->registrations()->where('user_id', Auth::id())->exists()) {
            return back()->with('success', 'You are already registered for this event.');
        }

        $status = $event->isFull() ? 'waitlisted' : 'confirmed';
        $amountPaid = 0;
        $reference = null;

        if (! $event->isFree() && $status === 'confirmed') {
            // Reuses the same gateway-independent payment flow as course checkout.
            $result = $this->payments->get()->charge(new ChargeRequest(
                amount: (float) $event->fee,
                currency: $event->currency,
                reference: 'EVT-'.Str::upper(Str::random(10)),
                description: $event->title,
            ));

            if (! $result->success) {
                return back()->with('error', $result->message ?? 'Payment could not be completed.');
            }
            $amountPaid = $event->fee;
            $reference = $result->reference;
        }

        EventRegistration::create([
            'event_id' => $event->id,
            'user_id' => Auth::id(),
            'status' => $status,
            'amount_paid' => $amountPaid,
            'gateway_reference' => $reference,
            'registered_at' => now(),
        ]);

        if ($amountPaid > 0) {
            $this->referrals->rewardFirstPayment(Auth::user(), "Event registration: {$event->title}");
        }

        return back()->with('success', $status === 'waitlisted'
            ? "This event is at capacity — you've been added to the waiting list."
            : 'You are registered for this event.');
    }

    public function destroy(Event $event): RedirectResponse
    {
        $event->registrations()->where('user_id', Auth::id())->delete();

        return back()->with('success', 'Registration cancelled.');
    }
}
