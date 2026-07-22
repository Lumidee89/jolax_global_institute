<?php

namespace App\Payments;

/**
 * Gateway-agnostic description of a charge — decouples the payment layer
 * from any specific Eloquent model (Order, ProductOrder, EventRegistration,
 * AppointmentBooking, ...) so every checkout-like flow in the app can share
 * the same PaymentGatewayContract.
 */
final class ChargeRequest
{
    public function __construct(
        public readonly float $amount,
        public readonly string $currency,
        public readonly string $reference,
        public readonly string $description,
    ) {
    }
}
