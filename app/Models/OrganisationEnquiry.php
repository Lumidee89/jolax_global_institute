<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'type', 'organisation_name', 'industry', 'contact_name', 'contact_email', 'contact_phone',
    'message', 'document_path', 'status', 'handled_by',
])]
class OrganisationEnquiry extends Model
{
    public function handler(): BelongsTo
    {
        return $this->belongsTo(User::class, 'handled_by');
    }
}
