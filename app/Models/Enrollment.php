<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

#[Fillable([
    'user_id', 'course_id', 'status', 'source', 'progress_percent',
    'enrolled_at', 'access_expires_at', 'completed_at',
])]
class Enrollment extends Model
{
    protected function casts(): array
    {
        return [
            'progress_percent' => 'decimal:2',
            'enrolled_at' => 'datetime',
            'access_expires_at' => 'datetime',
            'completed_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function course(): BelongsTo
    {
        return $this->belongsTo(Course::class);
    }

    public function lessonProgress(): HasMany
    {
        return $this->hasMany(LessonProgress::class);
    }

    public function certificate(): HasOne
    {
        return $this->hasOne(Certificate::class);
    }

    public function hasExpired(): bool
    {
        return $this->access_expires_at !== null && $this->access_expires_at->isPast();
    }
}
