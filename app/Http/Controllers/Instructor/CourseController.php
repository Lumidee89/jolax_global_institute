<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Course;
use App\Models\ThematicField;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class CourseController extends Controller
{
    public function index(): Response
    {
        $courses = Auth::user()->coursesTaught()->withCount(['enrollments'])->get();

        return Inertia::render('Instructor/Courses/Index', [
            'courses' => $courses->map(fn (Course $c) => [
                'title' => $c->title,
                'slug' => $c->slug,
                'status' => $c->status,
                'learners' => $c->enrollments_count,
                'lesson_count' => $c->lesson_count,
                'updated_at' => $c->updated_at->diffForHumans(),
            ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Instructor/Courses/Create', [
            'thematicFields' => ThematicField::orderBy('order')->get(['id', 'name']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        $course = Course::create([
            ...$data,
            'title' => Course::TITLE_PREFIX.$data['title'],
            'code' => Course::generateUniqueCode(),
            'slug' => Course::generateUniqueSlug($data['title']),
            'instructor_id' => Auth::id(),
            'currency' => 'NGN',
            'status' => 'draft',
            'pass_mark' => 70,
            'max_attempts' => 3,
        ]);

        AuditLog::record('course.created', $course);

        return redirect()->route('instructor.courses.curriculum', $course->slug)
            ->with('success', 'Course created. Now build out its modules and lessons.');
    }

    public function edit(Course $course): Response
    {
        self::authorizeCourse($course);

        return Inertia::render('Instructor/Courses/Settings', [
            'course' => $this->courseSettingsPayload($course),
            'thematicFields' => ThematicField::orderBy('order')->get(['id', 'name']),
            'canDelete' => $course->enrollments()->doesntExist(),
        ]);
    }

    public function update(Request $request, Course $course): RedirectResponse
    {
        self::authorizeCourse($course);

        $data = $this->validated($request, $course);

        $course->update([
            ...$data,
            'title' => Course::TITLE_PREFIX.$data['title'],
        ]);

        AuditLog::record('course.updated', $course);

        return back()->with('success', 'Course settings saved.');
    }

    public function submitForReview(Course $course): RedirectResponse
    {
        self::authorizeCourse($course);

        abort_unless($course->status === 'draft', 422, 'Only draft courses can be submitted for review.');
        abort_if($course->modules()->doesntExist(), 422, 'Add at least one module before submitting for review.');

        $course->update(['status' => 'review']);

        AuditLog::record('course.submitted_for_review', $course);

        return back()->with('success', 'Course submitted for review. An administrator will publish it once approved.');
    }

    public function destroy(Course $course): RedirectResponse
    {
        self::authorizeCourse($course);

        if ($course->enrollments()->exists()) {
            return back()->with('error', 'This course has enrolled learners and cannot be deleted — contact an administrator to archive it instead.');
        }

        AuditLog::record('course.deleted', $course);

        $course->delete();

        return redirect()->route('instructor.courses.index')->with('success', 'Course deleted.');
    }

    public function curriculum(Course $course): Response
    {
        self::authorizeCourse($course);

        $course->load(['modules.lessons' => fn ($q) => $q->orderBy('order')]);

        return Inertia::render('Instructor/Courses/Curriculum', [
            'course' => [
                'title' => $course->title,
                'slug' => $course->slug,
                'status' => $course->status,
            ],
            'modules' => $course->modules->map(fn ($m) => [
                'id' => $m->id,
                'title' => $m->title,
                'description' => $m->description,
                'order' => $m->order,
                'lessons' => $m->lessons->map(fn ($l) => [
                    'id' => $l->id,
                    'title' => $l->title,
                    'type' => $l->type,
                    'order' => $l->order,
                    'duration_seconds' => $l->duration_seconds,
                    'is_previewable' => $l->is_previewable,
                ]),
            ]),
        ]);
    }

    private function courseSettingsPayload(Course $course): array
    {
        return [
            'title' => str_replace(Course::TITLE_PREFIX, '', $course->title),
            'slug' => $course->slug,
            'status' => $course->status,
            'short_description' => $course->short_description,
            'overview' => $course->overview,
            'learning_outcomes' => implode("\n", $course->learning_outcomes ?? []),
            'intended_participants' => $course->intended_participants,
            'thematic_field_id' => $course->thematic_field_id,
            'duration_text' => $course->duration_text,
            'expected_hours' => $course->expected_hours,
            'delivery_mode' => $course->delivery_mode,
            'progression_mode' => $course->progression_mode,
            'access_period_type' => $course->access_period_type,
            'access_period_days' => $course->access_period_days,
            'fee' => (float) $course->fee,
        ];
    }

    private function validated(Request $request, ?Course $course = null): array
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'short_description' => 'required|string|max:500',
            'overview' => 'nullable|string|max:10000',
            'learning_outcomes' => 'nullable|string|max:5000',
            'intended_participants' => 'nullable|string|max:2000',
            'thematic_field_id' => 'nullable|exists:thematic_fields,id',
            'duration_text' => 'nullable|string|max:100',
            'expected_hours' => 'nullable|integer|min:1',
            'delivery_mode' => 'required|in:self_paced,cohort,hybrid',
            'progression_mode' => 'required|in:sequential,open',
            'access_period_type' => 'required|in:lifetime,fixed',
            'access_period_days' => 'nullable|required_if:access_period_type,fixed|integer|min:1',
            'fee' => 'required|numeric|min:0',
        ]);

        $data['learning_outcomes'] = collect(preg_split('/\r?\n/', (string) $data['learning_outcomes']))
            ->map(fn ($line) => trim($line))
            ->filter()
            ->values()
            ->all();

        if ($data['access_period_type'] === 'lifetime') {
            $data['access_period_days'] = null;
        }

        return $data;
    }

    public static function authorizeCourse(Course $course): void
    {
        $user = Auth::user();
        abort_unless(
            $user->hasRole('Super Administrator') || $user->hasRole('Academic Administrator') || $course->instructor_id === $user->id,
            403
        );
    }
}
