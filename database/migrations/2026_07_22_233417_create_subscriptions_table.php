<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('subscriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->enum('plan', ['monthly', 'yearly']);
            $table->decimal('amount', 10, 2);
            $table->string('currency', 3)->default('USD');

            $table->dateTime('started_at');
            // Access is gated purely by this timestamp — there is no
            // recurring auto-billing/webhook in this app, so `status` below
            // is informational only (never used to decide access).
            $table->dateTime('current_period_end');
            $table->enum('status', ['active', 'canceled'])->default('active');
            $table->dateTime('canceled_at')->nullable();

            $table->string('gateway')->default('manual');
            $table->string('gateway_reference')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('subscriptions');
    }
};
