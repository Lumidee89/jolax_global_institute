<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('resources', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('file_path');
            $table->enum('type', ['white_paper', 'case_study', 'template', 'toolkit', 'research_publication', 'reading'])->default('white_paper');
            $table->string('category')->nullable();
            // public: anyone; registered: any logged-in user; premium: reserved for future membership tiers (PRD §9.4/§9.5).
            $table->enum('access_level', ['public', 'registered', 'premium'])->default('registered');
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('resources');
    }
};
