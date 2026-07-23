<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('platform_settings', function (Blueprint $table) {
            $table->id();
            // JSON/TEXT/BLOB columns can't carry a literal DEFAULT on MySQL/MariaDB
            // (errors with #1101 on import) — PlatformSetting::current() supplies
            // these values explicitly instead when the singleton row is first created.
            $table->json('enabled_languages');
            $table->json('display_currencies');
            $table->string('settlement_currency', 3)->default('USD');
            $table->boolean('ai_search_enabled')->default(true);
            $table->boolean('ai_recommendations_enabled')->default(false);

            $table->boolean('subscriptions_enabled')->default(true);
            $table->decimal('subscription_monthly_price', 10, 2)->default(49.00);
            $table->decimal('subscription_yearly_price', 10, 2)->default(499.00);
            $table->decimal('referral_reward_amount', 10, 2)->default(25.00);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('platform_settings');
    }
};
