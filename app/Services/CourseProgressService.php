<?php

namespace App\Services;

use App\Models\Enrollment;

class CourseProgressService
{
    public function __construct(private readonly CertificateService $certificates)
    {
    }

    /**
     * Recompute an enrollment's completion percentage from lesson progress,
     * and — where every video/reading lesson is complete and every course
     * assessment has been passed — mark the enrollment complete and issue
     * the certificate (PRD §10.1/§10.2).
     */
    public function recalculate(Enrollment $enrollment): Enrollment
    {
        $course = $enrollment->course()->with(['lessons', 'assessments.attempts' => function ($q) use ($enrollment) {
            $q->where('user_id', $enrollment->user_id);
        }])->first();

        $trackedLessons = $course->lessons->whereIn('type', ['video', 'reading']);
        $totalLessons = $trackedLessons->count();

        $completedLessonIds = $enrollment->lessonProgress()
            ->where('status', 'completed')
            ->pluck('lesson_id');

        $completedLessons = $trackedLessons->whereIn('id', $completedLessonIds)->count();

        $assessmentsPassed = $course->assessments->every(
            fn ($assessment) => $assessment->attempts->contains(fn ($attempt) => $attempt->status === 'passed')
        );

        $lessonWeight = $totalLessons > 0 ? 90 : 0;
        $assessmentWeight = $course->assessments->isNotEmpty() ? 10 : 0;
        $maxPercent = $lessonWeight + $assessmentWeight ?: 100;

        $percent = $totalLessons > 0
            ? ($completedLessons / $totalLessons) * $lessonWeight
            : 0;

        if ($assessmentWeight && $assessmentsPassed) {
            $percent += $assessmentWeight;
        }

        $percent = $maxPercent > 0 ? round(($percent / $maxPercent) * 100, 2) : 0;

        $isComplete = $totalLessons > 0
            && $completedLessons === $totalLessons
            && ($course->assessments->isEmpty() || $assessmentsPassed);

        $enrollment->progress_percent = $isComplete ? 100 : $percent;

        if ($isComplete && $enrollment->status !== 'completed') {
            $enrollment->status = 'completed';
            $enrollment->completed_at = now();
        }

        $enrollment->save();

        if ($isComplete) {
            $this->certificates->issueFor($enrollment);
        }

        return $enrollment;
    }
}
