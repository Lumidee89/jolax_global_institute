<?php

namespace App\Http\Controllers\Learner;

use App\Http\Controllers\Controller;
use App\Models\Assessment;
use App\Models\AssessmentAnswer;
use App\Models\AssessmentAttempt;
use App\Models\Course;
use App\Services\CourseProgressService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class AssessmentController extends Controller
{
    public function __construct(private readonly CourseProgressService $progress)
    {
    }

    public function show(Course $course, Assessment $assessment): Response
    {
        $enrollment = $this->requireEnrollment($course);
        abort_unless($assessment->course_id === $course->id, 404);

        $attempts = $assessment->attempts()->where('user_id', Auth::id())->orderByDesc('id')->get();
        $latest = $attempts->first();
        $hasPassed = $attempts->contains(fn ($a) => $a->status === 'passed');

        $questions = $latest && $latest->status === 'in_progress'
            ? $assessment->questions->map(fn ($q) => [
                'id' => $q->id,
                'type' => $q->type,
                'prompt' => $q->prompt,
                'options' => $q->options,
            ])
            : [];

        return Inertia::render('Learner/Assessment', [
            'course' => ['slug' => $course->slug, 'title' => $course->title],
            'assessment' => [
                'id' => $assessment->id,
                'title' => $assessment->title,
                'instructions' => $assessment->instructions,
                'pass_mark' => $assessment->pass_mark,
                'max_attempts' => $assessment->max_attempts,
                'question_count' => $assessment->questions()->count(),
            ],
            'attemptsUsed' => $attempts->count(),
            'hasPassed' => $hasPassed,
            'currentAttempt' => $latest && $latest->status === 'in_progress' ? ['id' => $latest->id] : null,
            'lastResult' => $latest && $latest->status !== 'in_progress' ? [
                'status' => $latest->status,
                'score_percent' => $latest->score_percent,
                'answers' => $latest->answers()->with('question')->get()->map(fn ($a) => [
                    'question' => $a->question->prompt,
                    'is_correct' => $a->is_correct,
                ]),
            ] : null,
            'questions' => $questions,
        ]);
    }

    public function start(Course $course, Assessment $assessment): RedirectResponse
    {
        $enrollment = $this->requireEnrollment($course);
        abort_unless($assessment->course_id === $course->id, 404);

        $attempts = $assessment->attempts()->where('user_id', Auth::id());
        $hasPassed = $attempts->clone()->where('status', 'passed')->exists();
        $used = $attempts->clone()->count();

        if (! $hasPassed && $used >= $assessment->max_attempts) {
            return back()->with('error', 'You have used all attempts for this assessment. Contact learner support to request an extension.');
        }

        AssessmentAttempt::create([
            'assessment_id' => $assessment->id,
            'user_id' => Auth::id(),
            'attempt_number' => $used + 1,
            'status' => 'in_progress',
            'started_at' => now(),
        ]);

        return redirect()->route('learning.assessment.show', [$course->slug, $assessment->id]);
    }

    public function submit(Request $request, Course $course, Assessment $assessment): RedirectResponse
    {
        $enrollment = $this->requireEnrollment($course);
        abort_unless($assessment->course_id === $course->id, 404);

        $attempt = $assessment->attempts()
            ->where('user_id', Auth::id())
            ->where('status', 'in_progress')
            ->latest('id')
            ->firstOrFail();

        $data = $request->validate(['answers' => 'required|array']);

        $totalPoints = 0;
        $awardedPoints = 0;

        foreach ($assessment->questions as $question) {
            $totalPoints += $question->points;
            $response = $data['answers'][$question->id] ?? null;
            $isCorrect = $question->isAutoGraded()
                ? $response !== null && $question->correct_answer === [$response]
                : null;

            if ($isCorrect) {
                $awardedPoints += $question->points;
            }

            AssessmentAnswer::create([
                'assessment_attempt_id' => $attempt->id,
                'question_id' => $question->id,
                'response' => $response !== null ? [$response] : null,
                'is_correct' => $isCorrect,
                'points_awarded' => $isCorrect ? $question->points : 0,
            ]);
        }

        $scorePercent = $totalPoints > 0 ? round(($awardedPoints / $totalPoints) * 100, 2) : 0;
        $passed = $scorePercent >= $assessment->pass_mark;

        $attempt->update([
            'status' => $passed ? 'passed' : 'failed',
            'score_percent' => $scorePercent,
            'submitted_at' => now(),
            'graded_at' => now(),
        ]);

        $this->progress->recalculate($enrollment->fresh());

        return redirect()->route('learning.assessment.show', [$course->slug, $assessment->id])
            ->with($passed ? 'success' : 'error', $passed ? 'Assessment passed.' : 'Assessment not yet passed — review and try again.');
    }

    private function requireEnrollment(Course $course)
    {
        $enrollment = $course->enrollments()->where('user_id', Auth::id())->first();
        abort_unless($enrollment && $enrollment->status !== 'suspended', 403, 'You are not enrolled in this course.');

        return $enrollment;
    }
}
