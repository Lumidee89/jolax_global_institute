<?php

namespace App\Payments;

use RuntimeException;

/**
 * Interface-ready stub demonstrating the platform's gateway independence.
 * Not wired to live Paystack credentials — supplying PAYSTACK_SECRET_KEY in
 * .env and completing the HTTP calls below is a later, user-directed step.
 * Nothing else in the codebase needs to change when that happens.
 */
class PaystackGateway implements PaymentGatewayContract
{
    public function key(): string
    {
        return 'paystack';
    }

    public function label(): string
    {
        return 'Pay with Card (Paystack)';
    }

    public function charge(ChargeRequest $request): PaymentResult
    {
        if (blank(config('services.paystack.secret'))) {
            throw new RuntimeException('Paystack is not configured yet. Set PAYSTACK_SECRET_KEY in .env to enable this gateway.');
        }

        // Live integration: POST to https://api.paystack.co/transaction/initialize
        // with amount (kobo), email, reference, callback_url, then return the
        // authorization_url as redirectUrl below.
        return new PaymentResult(success: false, message: 'Paystack integration pending credentials.');
    }

    public function verify(string $gatewayReference): PaymentResult
    {
        // Live integration: GET https://api.paystack.co/transaction/verify/{reference}
        return new PaymentResult(success: false, message: 'Paystack integration pending credentials.');
    }

    public function refund(string $gatewayReference, float $amount): PaymentResult
    {
        return new PaymentResult(success: false, message: 'Paystack integration pending credentials.');
    }
}
