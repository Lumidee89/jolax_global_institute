<?php

use App\Http\Controllers\Instructor\AppointmentServiceController;
use App\Http\Controllers\Instructor\AppointmentSlotController;
use App\Http\Controllers\Instructor\AssessmentController;
use App\Http\Controllers\Instructor\CourseController;
use App\Http\Controllers\Instructor\CourseModuleController;
use App\Http\Controllers\Instructor\DashboardController;
use App\Http\Controllers\Instructor\LessonController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:Instructor'])->prefix('instructor')->name('instructor.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/courses', [CourseController::class, 'index'])->name('courses.index');
    Route::get('/courses/create', [CourseController::class, 'create'])->name('courses.create');
    Route::post('/courses', [CourseController::class, 'store'])->name('courses.store');
    Route::get('/courses/{course:slug}/edit', [CourseController::class, 'edit'])->name('courses.edit');
    Route::put('/courses/{course:slug}', [CourseController::class, 'update'])->name('courses.update');
    Route::delete('/courses/{course:slug}', [CourseController::class, 'destroy'])->name('courses.destroy');
    Route::post('/courses/{course:slug}/submit-review', [CourseController::class, 'submitForReview'])->name('courses.submit-review');
    Route::get('/courses/{course:slug}/curriculum', [CourseController::class, 'curriculum'])->name('courses.curriculum');

    Route::post('/courses/{course:slug}/modules', [CourseModuleController::class, 'store'])->name('modules.store');
    Route::put('/courses/{course:slug}/modules/{module}', [CourseModuleController::class, 'update'])->name('modules.update');
    Route::delete('/courses/{course:slug}/modules/{module}', [CourseModuleController::class, 'destroy'])->name('modules.destroy');
    Route::post('/courses/{course:slug}/modules/{module}/move', [CourseModuleController::class, 'move'])->name('modules.move');

    Route::post('/courses/{course:slug}/modules/{module}/lessons', [LessonController::class, 'store'])->name('lessons.store');
    Route::get('/courses/{course:slug}/lessons/{lesson}', [LessonController::class, 'edit'])->name('lessons.edit');
    Route::get('/courses/{course:slug}/lessons/{lesson}/preview', [LessonController::class, 'preview'])->name('lessons.preview');
    Route::put('/courses/{course:slug}/lessons/{lesson}', [LessonController::class, 'update'])->name('lessons.update');
    Route::put('/courses/{course:slug}/lessons/{lesson}/transcript', [LessonController::class, 'updateTranscript'])->name('lessons.transcript.update');
    Route::delete('/courses/{course:slug}/lessons/{lesson}', [LessonController::class, 'destroy'])->name('lessons.destroy');
    Route::post('/courses/{course:slug}/lessons/{lesson}/move', [LessonController::class, 'move'])->name('lessons.move');

    Route::get('/courses/{course:slug}/quiz', [AssessmentController::class, 'edit'])->name('quiz.edit');
    Route::put('/courses/{course:slug}/quiz', [AssessmentController::class, 'update'])->name('quiz.update');
    Route::post('/courses/{course:slug}/quiz/questions', [AssessmentController::class, 'storeQuestion'])->name('quiz.questions.store');
    Route::put('/courses/{course:slug}/quiz/questions/{question}', [AssessmentController::class, 'updateQuestion'])->name('quiz.questions.update');
    Route::delete('/courses/{course:slug}/quiz/questions/{question}', [AssessmentController::class, 'destroyQuestion'])->name('quiz.questions.destroy');

    Route::get('/appointments', [AppointmentServiceController::class, 'index'])->name('appointments.index');
    Route::get('/appointments/create', [AppointmentServiceController::class, 'create'])->name('appointments.create');
    Route::post('/appointments', [AppointmentServiceController::class, 'store'])->name('appointments.store');
    Route::get('/appointments/{service}/edit', [AppointmentServiceController::class, 'edit'])->name('appointments.edit');
    Route::put('/appointments/{service}', [AppointmentServiceController::class, 'update'])->name('appointments.update');

    Route::post('/appointments/{service}/slots', [AppointmentSlotController::class, 'store'])->name('appointments.slots.store');
    Route::delete('/appointments/slots/{slot}', [AppointmentSlotController::class, 'destroy'])->name('appointments.slots.destroy');
});
