<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Models\Assessment;
use App\Models\Course;
use App\Models\Question;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AssessmentController extends Controller
{
    public function edit(Course $course): Response
    {
        CourseController::authorizeCourse($course);

        $assessment = $this->resolveAssessment($course);
        $assessment->load(['questions' => fn ($q) => $q->orderBy('order')]);

        return Inertia::render('Instructor/Courses/Quiz', [
            'course' => ['title' => $course->title, 'slug' => $course->slug],
            'assessment' => [
                'id' => $assessment->id,
                'title' => $assessment->title,
                'instructions' => $assessment->instructions,
                'pass_mark' => $assessment->pass_mark,
                'max_attempts' => $assessment->max_attempts,
                'time_limit_minutes' => $assessment->time_limit_minutes,
            ],
            'questions' => $assessment->questions->map(fn (Question $q) => [
                'id' => $q->id,
                'type' => $q->type,
                'prompt' => $q->prompt,
                'options' => $q->options,
                'correct_answer' => $q->correct_answer,
                'points' => $q->points,
            ]),
        ]);
    }

    public function update(Request $request, Course $course): RedirectResponse
    {
        CourseController::authorizeCourse($course);

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'instructions' => 'nullable|string|max:2000',
            'pass_mark' => 'required|integer|min:1|max:100',
            'max_attempts' => 'required|integer|min:1|max:20',
            'time_limit_minutes' => 'nullable|integer|min:1',
        ]);

        $assessment = $this->resolveAssessment($course);
        $assessment->update($data);

        $course->syncAssessmentLessonPlacement();

        return back()->with('success', 'Quiz settings saved.');
    }

    public function storeQuestion(Request $request, Course $course): RedirectResponse
    {
        CourseController::authorizeCourse($course);

        $assessment = $this->resolveAssessment($course);
        $data = $this->validatedQuestion($request);

        $assessment->questions()->create([
            ...$data,
            'order' => $assessment->questions()->count(),
        ]);

        return back()->with('success', 'Question added.');
    }

    public function updateQuestion(Request $request, Course $course, Question $question): RedirectResponse
    {
        CourseController::authorizeCourse($course);
        abort_unless($question->assessment->course_id === $course->id, 404);

        $question->update($this->validatedQuestion($request));

        return back()->with('success', 'Question updated.');
    }

    public function destroyQuestion(Course $course, Question $question): RedirectResponse
    {
        CourseController::authorizeCourse($course);
        abort_unless($question->assessment->course_id === $course->id, 404);

        $assessment = $question->assessment;
        $question->delete();

        $assessment->questions()->orderBy('order')->get()->values()->each(
            fn (Question $q, int $i) => $q->update(['order' => $i])
        );

        return back()->with('success', 'Question deleted.');
    }

    private function validatedQuestion(Request $request): array
    {
        $data = $request->validate([
            'type' => 'required|in:multiple_choice,true_false',
            'prompt' => 'required|string|max:1000',
            'points' => 'required|integer|min:1|max:20',
            'options' => 'required_if:type,multiple_choice|array|min:2|max:6',
            'options.*.key' => 'required_with:options|string|max:5',
            'options.*.label' => 'required_with:options|string|max:255',
            'correct_answer' => 'required|string|max:5',
        ]);

        if ($data['type'] === 'true_false') {
            $data['options'] = [
                ['key' => 'true', 'label' => 'True'],
                ['key' => 'false', 'label' => 'False'],
            ];
        }

        $data['correct_answer'] = [$data['correct_answer']];

        return $data;
    }

    private function resolveAssessment(Course $course): Assessment
    {
        return $course->assessments()->first() ?? $course->assessments()->create([
            'title' => 'Final Assessment',
            'type' => 'quiz',
            'pass_mark' => 70,
            'max_attempts' => 3,
        ]);
    }
}
