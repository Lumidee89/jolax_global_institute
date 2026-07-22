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
            $table->json('enabled_languages')->default(json_encode(['en']));
            $table->json('display_currencies')->default(json_encode(['NGN']));
            $table->string('settlement_currency', 3)->default('NGN');
            $table->boolean('ai_search_enabled')->default(true);
            $table->boolean('ai_recommendations_enabled')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('platform_settings');
    }
};
