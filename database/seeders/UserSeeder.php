<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Dev-only seed accounts, one per role, so every dashboard in the build
     * can be exercised immediately. All share the password below.
     */
    public const DEV_PASSWORD = 'jglc-dev-2026';

    public function run(): void
    {
        $yemi = User::updateOrCreate(
            ['email' => 'yemi.adebanjo@jglc.test'],
            [
                'name' => 'Yemi Adebanjo',
                'headline' => 'Founder & Chief Executive Officer',
                'bio' => 'Founder and Executive Chairman of Jolax Global Leadership Centre. Two decades of experience in global executive strategy and institutional development.',
                'password' => self::DEV_PASSWORD,
                'email_verified_at' => now(),
            ]
        );
        $yemi->syncRoles(['Super Administrator', 'Instructor']);

        $academicAdmin = User::updateOrCreate(
            ['email' => 'academic.admin@jglc.test'],
            [
                'name' => 'Ngozi Balogun',
                'headline' => 'Academic Administrator',
                'password' => self::DEV_PASSWORD,
                'email_verified_at' => now(),
            ]
        );
        $academicAdmin->syncRoles(['Academic Administrator']);

        $assessor = User::updateOrCreate(
            ['email' => 'assessor@jglc.test'],
            [
                'name' => 'Dr. Alistair Vance',
                'headline' => 'Senior Faculty Assessor',
                'password' => self::DEV_PASSWORD,
                'email_verified_at' => now(),
            ]
        );
        $assessor->syncRoles(['Assessor']);

        $support = User::updateOrCreate(
            ['email' => 'support@jglc.test'],
            [
                'name' => 'Tolu Fashola',
                'headline' => 'Support Officer',
                'password' => self::DEV_PASSWORD,
                'email_verified_at' => now(),
            ]
        );
        $support->syncRoles(['Support Officer']);

        $finance = User::updateOrCreate(
            ['email' => 'finance@jglc.test'],
            [
                'name' => 'Ifeoma Chukwu',
                'headline' => 'Finance Officer',
                'password' => self::DEV_PASSWORD,
                'email_verified_at' => now(),
            ]
        );
        $finance->syncRoles(['Finance Officer']);

        $learner = User::updateOrCreate(
            ['email' => 'learner@jglc.test'],
            [
                'name' => 'Marcus Sterling',
                'headline' => 'Senior Lead Learner',
                'institution' => 'Sterling & Cole Advisory',
                'password' => self::DEV_PASSWORD,
                'email_verified_at' => now(),
            ]
        );
        $learner->syncRoles(['Learner']);
    }
}
