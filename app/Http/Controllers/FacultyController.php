<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class FacultyController extends Controller
{
    public function index(): Response
    {
        $faculty = User::role('Instructor')
            ->where('is_public_faculty', true)
            ->withCount(['coursesTaught' => fn ($q) => $q->where('status', 'published')])
            ->orderBy('name')
            ->get();

        return Inertia::render('Public/Faculty/Index', [
            'faculty' => $faculty->map(fn (User $u) => [
                'id' => $u->id,
                'name' => $u->name,
                'headline' => $u->headline,
                'expertise' => $u->expertise ?? [],
                'courses_count' => $u->courses_taught_count,
            ]),
        ]);
    }

    public function show(User $user): Response
    {
        abort_unless($user->is_public_faculty && $user->hasRole('Instructor'), 404);

        $courses = $user->coursesTaught()->where('status', 'published')->get(['id', 'title', 'slug', 'short_description']);

        return Inertia::render('Public/Faculty/Show', [
            'faculty' => [
                'id' => $user->id,
                'name' => $user->name,
                'headline' => $user->headline,
                'bio' => $user->bio,
                'expertise' => $user->expertise ?? [],
            ],
            'courses' => $courses,
        ]);
    }
}
