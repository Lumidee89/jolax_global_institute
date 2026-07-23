<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->string('slug')->unique();
            // Always the full official qualification name: "Professional Certificate in <Title>".
            // Enforced by App\Models\Course's saving guard — there is no separate marketing title.
            $table->string('title');
            $table->string('short_description');
            $table->longText('overview')->nullable();
            $table->json('learning_outcomes')->nullable();
            $table->text('intended_participants')->nullable();

            $table->foreignId('thematic_field_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('instructor_id')->nullable()->constrained('users')->nullOnDelete();

            $table->string('duration_text')->nullable();
            $table->unsignedInteger('module_count')->default(0);
            $table->unsignedInteger('lesson_count')->default(0);
            $table->unsignedInteger('expected_hours')->nullable();

            $table->decimal('fee', 10, 2)->default(0);
            $table->string('currency', 3)->default('USD');

            $table->enum('status', ['draft', 'review', 'scheduled', 'published', 'closed', 'archived'])->default('draft');
            $table->enum('delivery_mode', ['self_paced', 'cohort', 'hybrid'])->default('self_paced');
            $table->enum('progression_mode', ['sequential', 'open'])->default('sequential');
            $table->enum('access_period_type', ['lifetime', 'fixed'])->default('lifetime');
            $table->unsignedInteger('access_period_days')->nullable();

            $table->unsignedTinyInteger('pass_mark')->default(70);
            $table->unsignedTinyInteger('max_attempts')->default(3);

            $table->boolean('featured')->default(false);
            $table->timestamp('published_at')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};
