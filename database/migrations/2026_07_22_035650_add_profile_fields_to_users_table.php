<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('headline')->nullable()->after('name');
            $table->text('bio')->nullable()->after('headline');
            $table->string('institution')->nullable()->after('bio');
            $table->string('avatar_path')->nullable()->after('institution');
            $table->string('timezone')->default('Africa/Lagos')->after('avatar_path');
            $table->string('locale', 5)->default('en')->after('timezone');
            $table->boolean('is_active')->default(true)->after('locale');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['headline', 'bio', 'institution', 'avatar_path', 'timezone', 'locale', 'is_active']);
        });
    }
};
