<?php

namespace Database\Seeders;

use App\Models\ThematicField;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ThematicFieldSeeder extends Seeder
{
    /**
     * The thematic catalogue fields from PRD Appendix A. These are filters
     * only — never schools, never a compulsory grouping (PRD §3.1/§3.2).
     */
    public const FIELDS = [
        'Leadership Foundations and Intellectual Practice',
        'Personal Leadership and Human Understanding',
        'People Leadership and Workforce Development',
        'Management, Administration and Organisational Architecture',
        'Strategy, Performance and Execution',
        'Governance, Ethics and Institutional Accountability',
        'Communication, Public Leadership and Influence',
        'Negotiation, Stakeholder Relations and Conflict Resolution',
        'Change, Crisis and Organisational Recovery',
        'Project, Programme and Event Leadership',
        'Entrepreneurship, Business and Consulting',
        'Mentoring, Coaching, Training and Succession',
        'Church, Ministry and Kingdom Leadership',
    ];

    public function run(): void
    {
        foreach (self::FIELDS as $index => $name) {
            ThematicField::updateOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name, 'order' => $index]
            );
        }
    }
}
