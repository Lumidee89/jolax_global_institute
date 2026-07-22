<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('assessments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->text('instructions')->nullable();
            $table->enum('type', ['quiz', 'assignment', 'final_exam'])->default('quiz');
            $table->unsignedTinyInteger('pass_mark')->default(70);
            $table->unsignedTinyInteger('max_attempts')->default(3);
            $table->unsignedInteger('time_limit_minutes')->nullable();
            $table->boolean('randomize_questions')->default(false);
            $table->timestamps();
        });

        Schema::table('lessons', function (Blueprint $table) {
            $table->foreign('assessment_id')->references('id')->on('assessments')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('lessons', function (Blueprint $table) {
            $table->dropForeign(['assessment_id']);
        });
        Schema::dropIfExists('assessments');
    }
};
