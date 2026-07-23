<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\PlatformSetting;
use App\Models\ThematicField;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CourseCatalogueController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Course::published()->with('thematicField');

        if ($search = $request->string('q')->trim()->value()) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('short_description', 'like', "%{$search}%");
            });
        }

        if ($fieldSlug = $request->string('field')->value()) {
            $query->whereHas('thematicField', fn ($q) => $q->where('slug', $fieldSlug));
        }

        $sort = $request->string('sort')->value() ?: 'recommended';
        match ($sort) {
            'price_low' => $query->orderBy('fee'),
            'price_high' => $query->orderByDesc('fee'),
            'newest' => $query->orderByDesc('published_at'),
            default => $query->orderByDesc('featured')->orderByDesc('published_at'),
        };

        return Inertia::render('Public/Courses/Index', [
            'courses' => $query->paginate(12)->withQueryString()->through(fn (Course $c) => [
                'id' => $c->id,
                'title' => $c->title,
                'slug' => $c->slug,
                'short_description' => $c->short_description,
                'duration_text' => $c->duration_text,
                'fee' => $c->fee,
                'currency' => $c->currency,
                'thematic_field' => $c->thematicField?->name,
            ]),
            'fields' => ThematicField::withCount(['courses' => fn ($q) => $q->published()])
                ->orderBy('order')
                ->get(['id', 'name', 'slug']),
            'filters' => [
                'q' => $search ?? '',
                'field' => $fieldSlug ?? '',
                'sort' => $sort,
            ],
            'subscriptionsEnabled' => PlatformSetting::current()->subscriptions_enabled,
            'hasActiveSubscription' => (bool) auth()->user()?->hasActiveSubscription(),
        ]);
    }

    public function show(Course $course): Response
    {
        abort_unless($course->status === 'published', 404);

        $course->load(['thematicField', 'instructor', 'modules.lessons']);

        $user = auth()->user();
        $isEnrolled = $user && (
            $course->enrollments()->where('user_id', $user->id)->exists()
            || $user->hasActiveSubscription()
        );

        return Inertia::render('Public/Courses/Show', [
            'course' => [
                'id' => $course->id,
                'title' => $course->title,
                'slug' => $course->slug,
                'short_description' => $course->short_description,
                'overview' => $course->overview,
                'learning_outcomes' => $course->learning_outcomes,
                'intended_participants' => $course->intended_participants,
                'duration_text' => $course->duration_text,
                'module_count' => $course->module_count,
                'lesson_count' => $course->lesson_count,
                'expected_hours' => $course->expected_hours,
                'fee' => $course->fee,
                'currency' => $course->currency,
                'delivery_mode' => $course->delivery_mode,
                'thematic_field' => $course->thematicField?->name,
                'instructor' => $course->instructor ? [
                    'name' => $course->instructor->name,
                    'headline' => $course->instructor->headline,
                ] : null,
                'modules' => $course->modules->map(fn ($m) => [
                    'title' => $m->title,
                    'description' => $m->description,
                    'lessons' => $m->lessons->map(fn ($l) => [
                        'title' => $l->title,
                        'type' => $l->type,
                        'duration_seconds' => $l->duration_seconds,
                    ]),
                ]),
            ],
            'isEnrolled' => $isEnrolled,
            'subscriptionsEnabled' => PlatformSetting::current()->subscriptions_enabled,
        ]);
    }
}
