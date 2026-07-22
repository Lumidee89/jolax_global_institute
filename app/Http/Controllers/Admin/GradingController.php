<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AssessmentAttempt;
use App\Models\AuditLog;
use App\Services\CourseProgressService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GradingController extends Controller
{
    public function __construct(private readonly CourseProgressService $progress)
    {
    }

    public function index(): Response
    {
        $attempts = AssessmentAttempt::with(['user', 'assessment.course'])
            ->whereIn('status', ['submitted', 'passed', 'failed'])
            ->latest('submitted_at')
            ->take(50)
            ->get();

        return Inertia::render('Admin/Grading/Index', [
            'stats' => [
                'pending' => AssessmentAttempt::where('status', 'submitted')->count(),
                'graded' => AssessmentAttempt::whereIn('status', ['passed', 'failed'])->count(),
            ],
            'attempts' => $attempts->map(fn (AssessmentAttempt $a) => [
                'id' => $a->id,
                'learner' => $a->user->name,
                'course' => $a->assessment->course->title,
                'assessment' => $a->assessment->title,
                'status' => $a->status,
                'score_percent' => $a->score_percent,
                'submitted_at' => $a->submitted_at?->toDateString(),
            ]),
        ]);
    }

    public function show(AssessmentAttempt $attempt): Response
    {
        $attempt->load(['user', 'assessment.course', 'answers.question']);

        return Inertia::render('Admin/Grading/Show', [
            'attempt' => [
                'id' => $attempt->id,
                'learner' => $attempt->user->name,
                'course' => $attempt->assessment->course->title,
                'assessment' => $attempt->assessment->title,
                'status' => $attempt->status,
                'score_percent' => $attempt->score_percent,
                'pass_mark' => $attempt->assessment->pass_mark,
            ],
            'answers' => $attempt->answers->map(fn ($a) => [
                'id' => $a->id,
                'prompt' => $a->question->prompt,
                'type' => $a->question->type,
                'response' => $a->response,
                'is_correct' => $a->is_correct,
                'points_awarded' => $a->points_awarded,
                'max_points' => $a->question->points,
                'auto_graded' => $a->question->isAutoGraded(),
            ]),
        ]);
    }

    public function grade(Request $request, AssessmentAttempt $attempt): RedirectResponse
    {
        $data = $request->validate([
            'points' => 'required|array',
            'points.*' => 'numeric|min:0',
        ]);

        foreach ($data['points'] as $answerId => $points) {
            $attempt->answers()->where('id', $answerId)->update([
                'points_awarded' => $points,
                'is_correct' => $points > 0,
            ]);
        }

        $totalPoints = $attempt->answers()->with('question')->get()->sum(fn ($a) => $a->question->points);
        $awarded = $attempt->answers()->sum('points_awarded');
        $scorePercent = $totalPoints > 0 ? round(($awarded / $totalPoints) * 100, 2) : 0;
        $passed = $scorePercent >= $attempt->assessment->pass_mark;

        $attempt->update([
            'status' => $passed ? 'passed' : 'failed',
            'score_percent' => $scorePercent,
            'graded_by' => $request->user()->id,
            'graded_at' => now(),
        ]);

        $enrollment = $attempt->assessment->course->enrollments()->where('user_id', $attempt->user_id)->first();
        if ($enrollment) {
            $this->progress->recalculate($enrollment);
        }

        AuditLog::record('assessment.graded', $attempt, ['score_percent' => $scorePercent]);

        return redirect()->route('admin.grading.index')->with('success', 'Grade submitted.');
    }
}
