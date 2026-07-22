<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * The seven staff/learner roles from PRD §4.1. Kept as a flat, separate
     * permission set per role from Phase One even though one person may hold
     * several concurrently at launch (Section 4 rationale).
     */
    public const ROLES = [
        'Super Administrator',
        'Academic Administrator',
        'Instructor',
        'Assessor',
        'Support Officer',
        'Finance Officer',
        'Learner',
    ];

    public function run(): void
    {
        foreach (self::ROLES as $role) {
            Role::firstOrCreate(['name' => $role, 'guard_name' => 'web']);
        }
    }
}
