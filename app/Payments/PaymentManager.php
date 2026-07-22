<?php

namespace App\Payments;

use InvalidArgumentException;

class PaymentManager
{
    /** @var array<string, PaymentGatewayContract> */
    private array $gateways = [];

    public function register(PaymentGatewayContract $gateway): void
    {
        $this->gateways[$gateway->key()] = $gateway;
    }

    public function get(?string $key = null): PaymentGatewayContract
    {
        $key ??= config('payments.default', 'manual');

        return $this->gateways[$key]
            ?? throw new InvalidArgumentException("Unknown payment gateway [{$key}].");
    }

    /** @return array<int, array{key: string, label: string}> */
    public function available(): array
    {
        return collect(config('payments.enabled', ['manual']))
            ->filter(fn ($key) => isset($this->gateways[$key]))
            ->map(fn ($key) => ['key' => $key, 'label' => $this->gateways[$key]->label()])
            ->values()
            ->all();
    }
}
