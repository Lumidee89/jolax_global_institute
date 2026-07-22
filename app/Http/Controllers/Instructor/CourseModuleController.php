<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\CourseModule;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class CourseModuleController extends Controller
{
    public function store(Request $request, Course $course): RedirectResponse
    {
        CourseController::authorizeCourse($course);

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:2000',
        ]);

        $course->modules()->create([
            ...$data,
            'order' => $course->modules()->count(),
        ]);

        $course->recalculateCounts();
        $course->syncAssessmentLessonPlacement();

        return back()->with('success', 'Module added.');
    }

    public function update(Request $request, Course $course, CourseModule $module): RedirectResponse
    {
        CourseController::authorizeCourse($course);
        abort_unless($module->course_id === $course->id, 404);

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:2000',
        ]);

        $module->update($data);

        return back()->with('success', 'Module updated.');
    }

    public function destroy(Course $course, CourseModule $module): RedirectResponse
    {
        CourseController::authorizeCourse($course);
        abort_unless($module->course_id === $course->id, 404);

        $module->delete();

        $this->resequence($course);
        $course->recalculateCounts();
        $course->syncAssessmentLessonPlacement();

        return back()->with('success', 'Module deleted.');
    }

    public function move(Request $request, Course $course, CourseModule $module): RedirectResponse
    {
        CourseController::authorizeCourse($course);
        abort_unless($module->course_id === $course->id, 404);

        $direction = $request->validate(['direction' => 'required|in:up,down'])['direction'];

        $siblings = $course->modules()->orderBy('order')->get();
        $index = $siblings->search(fn ($m) => $m->id === $module->id);
        $swapWith = $direction === 'up' ? $index - 1 : $index + 1;

        if ($swapWith >= 0 && $swapWith < $siblings->count()) {
            $other = $siblings[$swapWith];
            [$moduleOrder, $otherOrder] = [$module->order, $other->order];
            $module->update(['order' => $otherOrder]);
            $other->update(['order' => $moduleOrder]);
            $course->syncAssessmentLessonPlacement();
        }

        return back();
    }

    private function resequence(Course $course): void
    {
        $course->modules()->orderBy('order')->get()->values()->each(
            fn (CourseModule $m, int $i) => $m->update(['order' => $i])
        );
    }
}
