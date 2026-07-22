<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lessons', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_module_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->enum('type', ['video', 'reading', 'assessment'])->default('video');
            $table->unsignedInteger('order')->default(0);

            $table->string('video_path')->nullable();
            $table->unsignedInteger('duration_seconds')->nullable();
            $table->longText('content')->nullable(); // reading/article body
            $table->boolean('is_previewable')->default(false);

            // FK constraint added in create_assessments_table (runs after this migration).
            $table->foreignId('assessment_id')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lessons');
    }
};
