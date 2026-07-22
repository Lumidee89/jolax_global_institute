<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Public/Home', [
            'featuredCourses' => Course::published()
                ->orderByDesc('published_at')
                ->take(4)
                ->get(['id', 'title', 'slug', 'short_description', 'duration_text', 'delivery_mode', 'fee', 'currency']),
            'stats' => [
                'qualifications' => 231,
                'globalOffices' => 85,
                'graduates' => 150000,
                'employabilityRate' => 98,
                'activeLearners' => 1200000,
            ],
        ]);
    }
}
