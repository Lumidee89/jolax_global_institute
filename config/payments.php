<?php

return [
    // Settlement currency is authoritative regardless of display currency (PRD §9.2).
    'settlement_currency' => env('SETTLEMENT_CURRENCY', 'USD'),

    // Which gateway a checkout uses when none is explicitly chosen.
    'default' => env('PAYMENT_GATEWAY_DEFAULT', 'manual'),

    // Gateways offered at checkout. Add 'paystack' here once PAYSTACK_SECRET_KEY is set.
    'enabled' => ['manual'],
];
