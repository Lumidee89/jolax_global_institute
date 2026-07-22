<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description');
            $table->enum('type', ['digital', 'physical'])->default('digital');
            $table->decimal('price', 10, 2);
            $table->string('currency', 3)->default('NGN');
            $table->string('file_path')->nullable(); // digital products: available immediately after payment
            $table->unsignedInteger('stock')->nullable(); // physical products
            $table->decimal('shipping_cost', 10, 2)->nullable();
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
