<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['title', 'slug', 'description', 'type', 'price', 'currency', 'file_path', 'stock', 'shipping_cost', 'is_published'])]
class Product extends Model
{
    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'shipping_cost' => 'decimal:2',
            'is_published' => 'boolean',
        ];
    }

    public function orders(): HasMany
    {
        return $this->hasMany(ProductOrder::class);
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('is_published', true);
    }

    public function isPhysical(): bool
    {
        return $this->type === 'physical';
    }

    public function inStock(): bool
    {
        return ! $this->isPhysical() || $this->stock === null || $this->stock > 0;
    }
}
