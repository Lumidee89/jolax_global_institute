<?php

namespace App\Http\Controllers\Learner;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class MyLearningController extends Controller
{
    public function index(): Response
    {
        $enrollments = Auth::user()->enrollments()->with('course')->latest('enrolled_at')->get();

        $map = fn ($items) => $items->map(fn ($e) => [
            'id' => $e->id,
            'course' => [
                'title' => $e->course->title,
                'slug' => $e->course->slug,
                'duration_text' => $e->course->duration_text,
            ],
            'status' => $e->status,
            'progress_percent' => $e->progress_percent,
        ])->values();

        return Inertia::render('Learner/MyLearning', [
            'inProgress' => $map($enrollments->where('status', 'active')),
            'completed' => $map($enrollments->where('status', 'completed')),
            'expired' => $map($enrollments->where('status', 'expired')),
        ]);
    }
}
