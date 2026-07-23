<?php

namespace App\Http\Controllers\Learner;

use App\Http\Controllers\Controller;
use App\Models\AppointmentBooking;
use App\Models\AppointmentSlot;
use App\Payments\ChargeRequest;
use App\Payments\PaymentManager;
use App\Services\ReferralService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class BookingController extends Controller
{
    public function __construct(private readonly PaymentManager $payments, private readonly ReferralService $referrals)
    {
    }

    public function index(): Response
    {
        $bookings = AppointmentBooking::where('user_id', Auth::id())
            ->with(['slot.service.faculty'])
            ->whereHas('slot', fn ($q) => $q->orderBy('starts_at'))
            ->get()
            ->sortBy(fn ($b) => $b->slot->starts_at);

        return Inertia::render('Learner/Bookings', [
            'bookings' => $bookings->values()->map(fn (AppointmentBooking $b) => [
                'id' => $b->id,
                'service_title' => $b->slot->service->title,
                'type' => $b->slot->service->type,
                'faculty' => $b->slot->service->faculty->name,
                'starts_at' => $b->slot->starts_at,
                'status' => $b->status,
            ]),
        ]);
    }

    public function store(AppointmentSlot $slot): RedirectResponse
    {
        abort_unless($slot->isAvailable(), 422, 'This slot is no longer available.');

        if ($slot->bookings()->where('user_id', Auth::id())->exists()) {
            return back()->with('error', 'You already booked this slot.');
        }

        $service = $slot->service;
        $amountPaid = 0;
        $reference = null;

        if (! $service->isFree()) {
            $result = $this->payments->get()->charge(new ChargeRequest(
                amount: (float) $service->fee,
                currency: $service->currency,
                reference: 'APT-'.Str::upper(Str::random(10)),
                description: $service->title,
            ));

            if (! $result->success) {
                return back()->with('error', $result->message ?? 'Payment could not be completed.');
            }
            $amountPaid = $service->fee;
            $reference = $result->reference;
        }

        AppointmentBooking::create([
            'appointment_slot_id' => $slot->id,
            'user_id' => Auth::id(),
            'status' => 'confirmed',
            'amount_paid' => $amountPaid,
            'gateway_reference' => $reference,
        ]);

        if ($amountPaid > 0) {
            $this->referrals->rewardFirstPayment(Auth::user(), "Booking: {$service->title}");
        }

        return redirect()->route('bookings.index')->with('success', 'Your session is booked.');
    }

    public function destroy(AppointmentBooking $booking): RedirectResponse
    {
        abort_unless($booking->user_id === Auth::id(), 403);
        $booking->update(['status' => 'cancelled']);

        return back()->with('success', 'Booking cancelled.');
    }
}
