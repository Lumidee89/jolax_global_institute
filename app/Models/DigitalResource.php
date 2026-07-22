<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['title', 'description', 'file_path', 'type', 'category', 'access_level', 'is_published'])]
class DigitalResource extends Model
{
    protected $table = 'resources';

    protected function casts(): array
    {
        return [
            'is_published' => 'boolean',
        ];
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('is_published', true);
    }

    public function isAccessibleTo(?User $user): bool
    {
        return match ($this->access_level) {
            'public' => true,
            'registered' => $user !== null,
            'premium' => $user !== null, // membership tiers are a future phase (PRD §9.5); registered users get access for now
            default => false,
        };
    }
}
