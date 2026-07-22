<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['appointment_service_id', 'starts_at', 'ends_at', 'capacity'])]
class AppointmentSlot extends Model
{
    protected function casts(): array
    {
        return [
            'starts_at' => 'datetime',
            'ends_at' => 'datetime',
        ];
    }

    public function service(): BelongsTo
    {
        return $this->belongsTo(AppointmentService::class, 'appointment_service_id');
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(AppointmentBooking::class);
    }

    public function isAvailable(): bool
    {
        return $this->starts_at->isFuture()
            && $this->bookings()->where('status', 'confirmed')->count() < $this->capacity;
    }
}
