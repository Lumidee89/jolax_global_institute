<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['enabled_languages', 'display_currencies', 'settlement_currency', 'ai_search_enabled', 'ai_recommendations_enabled'])]
class PlatformSetting extends Model
{
    protected function casts(): array
    {
        return [
            'enabled_languages' => 'array',
            'display_currencies' => 'array',
            'ai_search_enabled' => 'boolean',
            'ai_recommendations_enabled' => 'boolean',
        ];
    }

    public static function current(): self
    {
        return self::firstOrCreate(['id' => 1]);
    }
}
