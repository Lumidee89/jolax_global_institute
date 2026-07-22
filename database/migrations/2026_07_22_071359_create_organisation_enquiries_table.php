<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('organisation_enquiries', function (Blueprint $table) {
            $table->id();
            // Shared primitive for Corporate Learning and Organisational Consulting (PRD §11.3/§14).
            $table->enum('type', ['corporate_learning', 'consulting'])->default('corporate_learning');
            $table->string('organisation_name');
            $table->string('industry')->nullable();
            $table->string('contact_name');
            $table->string('contact_email');
            $table->string('contact_phone')->nullable();
            $table->text('message');
            $table->string('document_path')->nullable();
            $table->enum('status', ['new', 'contacted', 'proposal_sent', 'won', 'lost'])->default('new');
            $table->foreignId('handled_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('organisation_enquiries');
    }
};
