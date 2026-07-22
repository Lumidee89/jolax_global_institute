<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Course;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CourseController extends Controller
{
    private const STATUSES = ['draft', 'review', 'scheduled', 'published', 'closed', 'archived'];

    public function index(): Response
    {
        $courses = Course::with(['instructor', 'thematicField'])->withCount('enrollments')->orderByDesc('updated_at')->get();

        return Inertia::render('Admin/Courses/Index', [
            'courses' => $courses->map(fn (Course $c) => [
                'id' => $c->id,
                'title' => $c->title,
                'code' => $c->code,
                'status' => $c->status,
                'instructor' => $c->instructor?->name,
                'thematic_field' => $c->thematicField?->name,
                'enrollments_count' => $c->enrollments_count,
                'fee' => $c->fee,
                'currency' => $c->currency,
            ]),
            'statuses' => self::STATUSES,
        ]);
    }

    public function updateStatus(Request $request, Course $course): RedirectResponse
    {
        $data = $request->validate(['status' => 'required|in:'.implode(',', self::STATUSES)]);

        $course->update([
            'status' => $data['status'],
            'published_at' => $data['status'] === 'published' ? ($course->published_at ?? now()) : $course->published_at,
        ]);

        AuditLog::record('course.status_changed', $course, ['status' => $data['status']]);

        return back()->with('success', 'Course status updated.');
    }
}
