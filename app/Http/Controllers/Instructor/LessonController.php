<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Course;
use App\Models\CourseModule;
use App\Models\Lesson;
use App\Models\Transcript;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class LessonController extends Controller
{
    public function store(Request $request, Course $course, CourseModule $module): RedirectResponse
    {
        CourseController::authorizeCourse($course);
        abort_unless($module->course_id === $course->id, 404);

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'type' => 'required|in:video,reading',
            'content' => 'nullable|string|max:5000',
            'duration_seconds' => 'nullable|integer|min:0',
            'is_previewable' => 'boolean',
        ]);

        $module->lessons()->create([
            ...$data,
            'order' => $module->lessons()->count(),
        ]);

        $course->recalculateCounts();
        $course->syncAssessmentLessonPlacement();

        return back()->with('success', 'Lesson added.');
    }

    public function destroy(Course $course, Lesson $lesson): RedirectResponse
    {
        CourseController::authorizeCourse($course);
        abort_unless($lesson->courseModule->course_id === $course->id, 404);
        abort_if($lesson->type === 'assessment', 422, 'The final assessment entry is managed automatically from the Quiz tab.');

        $module = $lesson->courseModule;
        $lesson->delete();

        $module->lessons()->orderBy('order')->get()->values()->each(
            fn (Lesson $l, int $i) => $l->update(['order' => $i])
        );

        $course->recalculateCounts();
        $course->syncAssessmentLessonPlacement();

        return back()->with('success', 'Lesson deleted.');
    }

    public function move(Request $request, Course $course, Lesson $lesson): RedirectResponse
    {
        CourseController::authorizeCourse($course);
        abort_unless($lesson->courseModule->course_id === $course->id, 404);
        abort_if($lesson->type === 'assessment', 422);

        $direction = $request->validate(['direction' => 'required|in:up,down'])['direction'];

        $siblings = $lesson->courseModule->lessons()->orderBy('order')->get()
            ->reject(fn (Lesson $l) => $l->type === 'assessment')
            ->values();
        $index = $siblings->search(fn ($l) => $l->id === $lesson->id);
        $swapWith = $direction === 'up' ? $index - 1 : $index + 1;

        if ($swapWith >= 0 && $swapWith < $siblings->count()) {
            $other = $siblings[$swapWith];
            [$lessonOrder, $otherOrder] = [$lesson->order, $other->order];
            $lesson->update(['order' => $otherOrder]);
            $other->update(['order' => $lessonOrder]);
        }

        return back();
    }

    public function edit(Course $course, Lesson $lesson): Response
    {
        CourseController::authorizeCourse($course);
        abort_unless($lesson->courseModule->course_id === $course->id, 404);

        $course->load('modules.lessons');
        $transcript = $lesson->approvedTranscript('en');

        return Inertia::render('Instructor/Courses/Editor', [
            'course' => [
                'title' => $course->title,
                'slug' => $course->slug,
                'modules' => $course->modules->map(fn ($m) => [
                    'id' => $m->id,
                    'title' => $m->title,
                    'lessons' => $m->lessons->map(fn ($l) => [
                        'id' => $l->id,
                        'title' => $l->title,
                        'type' => $l->type,
                    ]),
                ]),
            ],
            'lesson' => [
                'id' => $lesson->id,
                'title' => $lesson->title,
                'content' => $lesson->content,
                'video_path' => $lesson->video_path,
                'duration_seconds' => $lesson->duration_seconds,
                'is_previewable' => $lesson->is_previewable,
            ],
            'transcript' => [
                'version' => $transcript?->version,
                'status' => $transcript?->status,
                'segments' => $transcript?->segments ?? [],
            ],
        ]);
    }

    public function preview(Course $course, Lesson $lesson): Response
    {
        CourseController::authorizeCourse($course);
        abort_unless($lesson->courseModule->course_id === $course->id, 404);

        return Inertia::render('Instructor/Courses/Preview', [
            'course' => ['title' => $course->title, 'slug' => $course->slug],
            'lesson' => [
                'title' => $lesson->title,
                'content' => $lesson->content,
                'video_path' => $lesson->video_path,
                'duration_seconds' => $lesson->duration_seconds ?? 120,
            ],
            'transcript' => $lesson->approvedTranscript('en')?->segments ?? [],
        ]);
    }

    public function update(Request $request, Course $course, Lesson $lesson): RedirectResponse
    {
        CourseController::authorizeCourse($course);
        abort_unless($lesson->courseModule->course_id === $course->id, 404);

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'nullable|string|max:5000',
            'duration_seconds' => 'nullable|integer|min:0',
            'is_previewable' => 'boolean',
            'video' => 'nullable|file|mimetypes:video/mp4,video/quicktime|max:512000',
        ]);

        if ($request->hasFile('video')) {
            $data['video_path'] = Storage::disk('public')->url(
                $request->file('video')->store('lessons', 'public')
            );
        }

        $lesson->update(collect($data)->except('video')->toArray());

        AuditLog::record('lesson.updated', $lesson, ['course' => $course->slug]);

        return back()->with('success', 'Lesson saved.');
    }

    public function updateTranscript(Request $request, Course $course, Lesson $lesson): RedirectResponse
    {
        CourseController::authorizeCourse($course);
        abort_unless($lesson->courseModule->course_id === $course->id, 404);

        $data = $request->validate([
            'segments' => 'required|array|min:1',
            'segments.*.start' => 'required|numeric|min:0',
            'segments.*.end' => 'required|numeric|min:0',
            'segments.*.text' => 'required|string',
        ]);

        // Versioned: an approved transcript is never overwritten in place (PRD §7).
        $nextVersion = ($lesson->transcripts()->where('language', 'en')->max('version') ?? 0) + 1;

        Transcript::create([
            'lesson_id' => $lesson->id,
            'language' => 'en',
            'status' => 'approved',
            'version' => $nextVersion,
            'segments' => $data['segments'],
            'approved_by' => Auth::id(),
            'approved_at' => now(),
        ]);

        AuditLog::record('transcript.updated', $lesson, ['course' => $course->slug, 'version' => $nextVersion]);

        return back()->with('success', 'Transcript saved as version '.$nextVersion.'.');
    }
}
