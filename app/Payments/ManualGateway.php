<?php

namespace App\Payments;

use Illuminate\Support\Str;

/**
 * Working default gateway for this build. Simulates JGLC's "offline payment
 * approval" allowance (PRD §9.1): the charge completes instantly so every
 * checkout-like flow is testable without external gateway credentials.
 * Swap the bound implementation in config/payments.php once real gateway
 * keys are supplied.
 */
class ManualGateway implements PaymentGatewayContract
{
    public function key(): string
    {
        return 'manual';
    }

    public function label(): string
    {
        return 'Pay Now (Bank Transfer / Card — Admin Confirmed)';
    }

    public function charge(ChargeRequest $request): PaymentResult
    {
        return new PaymentResult(
            success: true,
            reference: 'MANUAL-'.Str::upper(Str::random(10)),
            redirectUrl: null,
            message: 'Payment confirmed.',
        );
    }

    public function verify(string $gatewayReference): PaymentResult
    {
        return new PaymentResult(success: true, reference: $gatewayReference);
    }

    public function refund(string $gatewayReference, float $amount): PaymentResult
    {
        return new PaymentResult(success: true, reference: $gatewayReference, message: 'Refunded.');
    }
}
