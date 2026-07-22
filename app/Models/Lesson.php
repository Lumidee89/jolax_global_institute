<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable([
    'course_module_id', 'title', 'type', 'order', 'video_path',
    'duration_seconds', 'content', 'is_previewable', 'assessment_id',
])]
class Lesson extends Model
{
    protected function casts(): array
    {
        return [
            'is_previewable' => 'boolean',
        ];
    }

    public function courseModule(): BelongsTo
    {
        return $this->belongsTo(CourseModule::class);
    }

    public function assessment(): BelongsTo
    {
        return $this->belongsTo(Assessment::class);
    }

    public function resources(): HasMany
    {
        return $this->hasMany(LessonResource::class);
    }

    public function transcripts(): HasMany
    {
        return $this->hasMany(Transcript::class);
    }

    public function approvedTranscript(string $language = 'en'): ?Transcript
    {
        return $this->transcripts()
            ->where('language', $language)
            ->where('status', 'approved')
            ->orderByDesc('version')
            ->first();
    }
}
