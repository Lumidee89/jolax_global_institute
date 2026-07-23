<?php

use App\Http\Controllers\AboutController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\CourseCatalogueController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\Learner\SubscriptionController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\VerifyCertificateController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/about', [AboutController::class, 'index'])->name('about');

Route::get('/courses', [CourseCatalogueController::class, 'index'])->name('courses.index');
Route::get('/courses/{course:slug}', [CourseCatalogueController::class, 'show'])->name('courses.show');

// Public pricing page; the plan-picker/payment form on it only submits once
// authenticated (POST lives under the `auth` group in routes/learner.php).
Route::get('/subscribe', [SubscriptionController::class, 'show'])->name('subscription.show');

Route::get('/verify', [VerifyCertificateController::class, 'show'])->name('verify.form');
Route::get('/verify/{code}', [VerifyCertificateController::class, 'show'])->name('verify.show');

Route::get('/contact', [ContactController::class, 'create'])->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/learner.php';
require __DIR__.'/instructor.php';
require __DIR__.'/admin.php';
require __DIR__.'/modules.php';
require __DIR__.'/auth.php';
