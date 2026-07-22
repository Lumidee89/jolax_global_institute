<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $courses = Auth::user()->coursesTaught()->withCount(['enrollments'])->get();

        return Inertia::render('Instructor/Dashboard', [
            'stats' => [
                'activeCourses' => $courses->where('status', 'published')->count(),
                'totalLearners' => $courses->sum('enrollments_count'),
            ],
            'courses' => $courses->map(fn ($c) => [
                'title' => $c->title,
                'slug' => $c->slug,
                'status' => $c->status,
                'learners' => $c->enrollments_count,
            ]),
        ]);
    }
}
