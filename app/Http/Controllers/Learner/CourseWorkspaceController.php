<?php

namespace App\Http\Controllers\Learner;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Lesson;
use App\Models\LessonProgress;
use App\Services\CourseProgressService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class CourseWorkspaceController extends Controller
{
    public function __construct(private readonly CourseProgressService $progress)
    {
    }

    public function lesson(Course $course, Lesson $lesson): Response|RedirectResponse
    {
        $enrollment = $this->requireEnrollment($course);
        abort_unless($lesson->courseModule->course_id === $course->id, 404);

        $course->load(['modules.lessons']);
        $progressByLessonId = $enrollment->lessonProgress()->get()->keyBy('lesson_id');

        // Enforce sequential progression server-side, not just in the UI (PRD §15.1).
        if ($course->progression_mode === 'sequential' && ! $lesson->is_previewable) {
            $orderedLessons = $course->modules->flatMap->lessons->where('type', '!=', 'assessment')->values();
            $index = $orderedLessons->search(fn ($l) => $l->id === $lesson->id);
            for ($i = 0; $i < $index; $i++) {
                $priorId = $orderedLessons[$i]->id;
                if (($progressByLessonId[$priorId]->status ?? 'not_started') !== 'completed') {
                    return redirect()->route('learning.lesson', [$course->slug, $orderedLessons[$i]->id])
                        ->with('error', 'Complete the previous lesson before continuing.');
                }
            }
        }

        $transcript = $lesson->approvedTranscript('en');
        $ownProgress = $progressByLessonId->get($lesson->id);

        if (! $ownProgress) {
            $ownProgress = LessonProgress::create([
                'enrollment_id' => $enrollment->id,
                'lesson_id' => $lesson->id,
                'status' => 'in_progress',
            ]);
            $progressByLessonId->put($lesson->id, $ownProgress);
        }

        return Inertia::render('Learner/CourseWorkspace', [
            'course' => [
                'slug' => $course->slug,
                'title' => $course->title,
                'progression_mode' => $course->progression_mode,
                'modules' => $course->modules->map(fn ($m) => [
                    'id' => $m->id,
                    'title' => $m->title,
                    'lessons' => $m->lessons->map(fn ($l) => [
                        'id' => $l->id,
                        'title' => $l->title,
                        'type' => $l->type,
                        'assessment_id' => $l->assessment_id,
                    ]),
                ]),
            ],
            'lesson' => [
                'id' => $lesson->id,
                'title' => $lesson->title,
                'content' => $lesson->content,
                'video_path' => $lesson->video_path,
                'duration_seconds' => $lesson->duration_seconds ?? 120,
            ],
            'transcript' => $transcript?->segments ?? [],
            'progressByLessonId' => $progressByLessonId->map(fn ($p) => ['status' => $p->status])->toArray(),
            'enrollmentProgress' => $enrollment->progress_percent,
            'lastPosition' => $ownProgress->last_position_seconds,
        ]);
    }

    public function complete(Course $course, Lesson $lesson): RedirectResponse
    {
        $enrollment = $this->requireEnrollment($course);
        abort_unless($lesson->courseModule->course_id === $course->id, 404);

        LessonProgress::updateOrCreate(
            ['enrollment_id' => $enrollment->id, 'lesson_id' => $lesson->id],
            ['status' => 'completed', 'completed_at' => now(), 'last_position_seconds' => $lesson->duration_seconds ?? 0]
        );

        $this->progress->recalculate($enrollment->fresh());

        $next = $this->nextLesson($course, $lesson);

        if ($next) {
            return $next['type'] === 'assessment'
                ? redirect()->route('learning.assessment.show', [$course->slug, $next['assessment_id']])
                : redirect()->route('learning.lesson', [$course->slug, $next['id']])->with('success', 'Lesson completed.');
        }

        return redirect()->route('learning.index')->with('success', 'You have completed every lesson in this course.');
    }

    private function nextLesson(Course $course, Lesson $current): ?array
    {
        $course->loadMissing('modules.lessons');
        $ordered = $course->modules->flatMap->lessons->values();
        $index = $ordered->search(fn ($l) => $l->id === $current->id);

        $next = $ordered->get($index + 1);

        return $next ? [
            'id' => $next->id,
            'type' => $next->type,
            'assessment_id' => $next->assessment_id,
        ] : null;
    }

    private function requireEnrollment(Course $course)
    {
        $enrollment = $course->enrollments()->where('user_id', Auth::id())->first();
        abort_unless($enrollment && $enrollment->status !== 'suspended' && ! $enrollment->hasExpired(), 403, 'You are not enrolled in this course.');

        return $enrollment;
    }
}
