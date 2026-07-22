<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('appointment_services', function (Blueprint $table) {
            $table->id();
            $table->foreignId('faculty_id')->constrained('users')->cascadeOnDelete();
            // Shared primitive for Mentorship and Individual Consulting (PRD §11.3).
            $table->enum('type', ['mentorship', 'consulting'])->default('mentorship');
            $table->string('title');
            $table->text('description')->nullable();
            $table->decimal('fee', 10, 2)->default(0);
            $table->string('currency', 3)->default('NGN');
            $table->unsignedInteger('duration_minutes')->default(30);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('appointment_services');
    }
};
