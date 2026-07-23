<?php

use App\Http\Controllers\Learner\AssessmentController;
use App\Http\Controllers\Learner\CertificateController;
use App\Http\Controllers\Learner\CheckoutController;
use App\Http\Controllers\Learner\CourseWorkspaceController;
use App\Http\Controllers\Learner\DashboardController;
use App\Http\Controllers\Learner\MyLearningController;
use App\Http\Controllers\Learner\ReferralController;
use App\Http\Controllers\Learner\SubscriptionController;
use Illuminate\Support\Facades\Route;

// Any authenticated user may enrol, learn, and hold certificates — role
// gates in this codebase apply to staff capabilities, not to the learner
// experience itself (PRD §4.1's "Learner" role definition).
Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/my-learning', [MyLearningController::class, 'index'])->name('learning.index');

    Route::get('/my-learning/{course:slug}/lessons/{lesson}', [CourseWorkspaceController::class, 'lesson'])->name('learning.lesson');
    Route::post('/my-learning/{course:slug}/lessons/{lesson}/complete', [CourseWorkspaceController::class, 'complete'])->name('learning.lesson.complete');

    Route::get('/my-learning/{course:slug}/assessments/{assessment}', [AssessmentController::class, 'show'])->name('learning.assessment.show');
    Route::post('/my-learning/{course:slug}/assessments/{assessment}/start', [AssessmentController::class, 'start'])->name('learning.assessment.start');
    Route::post('/my-learning/{course:slug}/assessments/{assessment}/submit', [AssessmentController::class, 'submit'])->name('learning.assessment.submit');

    Route::get('/certificates', [CertificateController::class, 'index'])->name('certificates.index');
    Route::get('/certificates/{certificate}/download', [CertificateController::class, 'download'])->name('certificates.download');

    Route::get('/checkout/{course:slug}', [CheckoutController::class, 'show'])->name('checkout.show');
    Route::post('/checkout/{course:slug}', [CheckoutController::class, 'process'])->name('checkout.process');
    Route::get('/orders/{order}/receipt', [CheckoutController::class, 'receipt'])->name('checkout.receipt');

    Route::post('/subscribe', [SubscriptionController::class, 'process'])->name('subscription.process');
    Route::post('/subscribe/cancel', [SubscriptionController::class, 'cancel'])->name('subscription.cancel');

    Route::get('/referrals', [ReferralController::class, 'index'])->name('referrals.index');
});
