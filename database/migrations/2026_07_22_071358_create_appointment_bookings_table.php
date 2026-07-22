<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('appointment_bookings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('appointment_slot_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->enum('status', ['confirmed', 'cancelled', 'completed'])->default('confirmed');
            $table->decimal('amount_paid', 10, 2)->default(0);
            $table->string('gateway_reference')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->unique(['appointment_slot_id', 'user_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('appointment_bookings');
    }
};
