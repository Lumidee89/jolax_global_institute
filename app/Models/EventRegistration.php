<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['event_id', 'user_id', 'status', 'attended', 'registered_at', 'amount_paid', 'gateway_reference'])]
class EventRegistration extends Model
{
    protected function casts(): array
    {
        return [
            'attended' => 'boolean',
            'registered_at' => 'datetime',
            'amount_paid' => 'decimal:2',
        ];
    }

    public function event(): BelongsTo
    {
        return $this->belongsTo(Event::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
