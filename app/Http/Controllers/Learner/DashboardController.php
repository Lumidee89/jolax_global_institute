<?php

namespace App\Http\Controllers\Learner;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $user = Auth::user();

        $enrollments = $user->enrollments()->with('course')->latest('enrolled_at')->get();
        $continueLearning = $enrollments->firstWhere('status', 'active');

        return Inertia::render('Learner/Dashboard', [
            'continueLearning' => $continueLearning ? [
                'course' => [
                    'title' => $continueLearning->course->title,
                    'slug' => $continueLearning->course->slug,
                ],
                'progress_percent' => $continueLearning->progress_percent,
            ] : null,
            'stats' => [
                'enrolled' => $enrollments->count(),
                'completed' => $enrollments->where('status', 'completed')->count(),
                'certificates' => $user->certificates()->count(),
            ],
            'enrollments' => $enrollments->take(4)->map(fn ($e) => [
                'course' => ['title' => $e->course->title, 'slug' => $e->course->slug],
                'status' => $e->status,
                'progress_percent' => $e->progress_percent,
            ]),
        ]);
    }
}
