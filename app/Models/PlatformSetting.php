<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'enabled_languages', 'display_currencies', 'settlement_currency', 'ai_search_enabled', 'ai_recommendations_enabled',
    'subscriptions_enabled', 'subscription_monthly_price', 'subscription_yearly_price', 'referral_reward_amount',
])]
class PlatformSetting extends Model
{
    protected function casts(): array
    {
        return [
            'enabled_languages' => 'array',
            'display_currencies' => 'array',
            'ai_search_enabled' => 'boolean',
            'ai_recommendations_enabled' => 'boolean',
            'subscriptions_enabled' => 'boolean',
            'subscription_monthly_price' => 'decimal:2',
            'subscription_yearly_price' => 'decimal:2',
            'referral_reward_amount' => 'decimal:2',
        ];
    }

    public static function current(): self
    {
        return self::firstOrCreate(['id' => 1], [
            'enabled_languages' => ['en'],
            'display_currencies' => ['USD'],
            'settlement_currency' => 'USD',
            'ai_search_enabled' => true,
            'ai_recommendations_enabled' => false,
            'subscriptions_enabled' => true,
            'subscription_monthly_price' => 49.00,
            'subscription_yearly_price' => 499.00,
            'referral_reward_amount' => 25.00,
        ]);
    }
}
