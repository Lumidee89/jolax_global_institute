<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['assessment_id', 'type', 'prompt', 'options', 'correct_answer', 'points', 'order'])]
#[Hidden(['correct_answer'])]
class Question extends Model
{
    protected function casts(): array
    {
        return [
            'options' => 'array',
            'correct_answer' => 'array',
        ];
    }

    public function assessment(): BelongsTo
    {
        return $this->belongsTo(Assessment::class);
    }

    public function isAutoGraded(): bool
    {
        return in_array($this->type, ['multiple_choice', 'true_false'], true);
    }
}
