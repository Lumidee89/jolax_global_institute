<?php

namespace App\Payments;

/**
 * PRD §9.1/§16.2: the platform must remain gateway-independent — able to
 * activate or replace payment providers without redevelopment. Every
 * gateway (manual, Paystack, Stripe, ...) implements this same contract.
 * Deliberately Eloquent-free (see ChargeRequest) so any checkout-like flow
 * — course orders, bookstore orders, event registrations, appointment
 * bookings — can share one payment layer.
 */
interface PaymentGatewayContract
{
    public function key(): string;

    public function label(): string;

    /**
     * Begin a charge. For instant/offline gateways this completes
     * synchronously; for redirect-based gateways this returns a redirectUrl
     * the payer is sent to.
     */
    public function charge(ChargeRequest $request): PaymentResult;

    /**
     * Confirm a charge referenced by a gateway callback/webhook.
     */
    public function verify(string $gatewayReference): PaymentResult;

    public function refund(string $gatewayReference, float $amount): PaymentResult;
}
