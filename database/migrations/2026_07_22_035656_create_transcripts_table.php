<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transcripts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('lesson_id')->constrained()->cascadeOnDelete();
            $table->string('language', 5)->default('en');
            $table->enum('status', ['draft', 'reviewed', 'approved'])->default('draft');
            $table->unsignedInteger('version')->default(1);
            // [{start: seconds, end: seconds, text: string, speaker: string|null}, ...]
            $table->json('segments');
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();

            $table->unique(['lesson_id', 'language', 'version']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transcripts');
    }
};
