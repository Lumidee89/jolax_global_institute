<?php

use App\Http\Controllers\Admin\AppointmentController;
use App\Http\Controllers\Admin\CourseController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\EnrollmentController;
use App\Http\Controllers\Admin\EventController;
use App\Http\Controllers\Admin\GradingController;
use App\Http\Controllers\Admin\OrganisationEnquiryController;
use App\Http\Controllers\Admin\PostController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\ProductOrderController;
use App\Http\Controllers\Admin\ReferralController;
use App\Http\Controllers\Admin\ResourceController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\Admin\SubscriptionController;
use App\Http\Controllers\Admin\UserController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    Route::middleware('role:Super Administrator|Academic Administrator|Finance Officer|Support Officer|Assessor')
        ->get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::middleware('role:Super Administrator|Academic Administrator')->group(function () {
        Route::get('/courses', [CourseController::class, 'index'])->name('courses.index');
        Route::patch('/courses/{course}/status', [CourseController::class, 'updateStatus'])->name('courses.status');

        Route::get('/posts', [PostController::class, 'index'])->name('posts.index');
        Route::get('/posts/create', [PostController::class, 'create'])->name('posts.create');
        Route::post('/posts', [PostController::class, 'store'])->name('posts.store');
        Route::get('/posts/{post}/edit', [PostController::class, 'edit'])->name('posts.edit');
        Route::put('/posts/{post}', [PostController::class, 'update'])->name('posts.update');
        Route::delete('/posts/{post}', [PostController::class, 'destroy'])->name('posts.destroy');

        Route::get('/events', [EventController::class, 'index'])->name('events.index');
        Route::get('/events/create', [EventController::class, 'create'])->name('events.create');
        Route::post('/events', [EventController::class, 'store'])->name('events.store');
        Route::get('/events/{event}/edit', [EventController::class, 'edit'])->name('events.edit');
        Route::put('/events/{event}', [EventController::class, 'update'])->name('events.update');
        Route::get('/events/{event}/registrations', [EventController::class, 'registrations'])->name('events.registrations');

        Route::get('/resources', [ResourceController::class, 'index'])->name('resources.index');
        Route::get('/resources/create', [ResourceController::class, 'create'])->name('resources.create');
        Route::post('/resources', [ResourceController::class, 'store'])->name('resources.store');
        Route::get('/resources/{resource}/edit', [ResourceController::class, 'edit'])->name('resources.edit');
        Route::put('/resources/{resource}', [ResourceController::class, 'update'])->name('resources.update');
        Route::delete('/resources/{resource}', [ResourceController::class, 'destroy'])->name('resources.destroy');

        Route::get('/products', [ProductController::class, 'index'])->name('products.index');
        Route::get('/products/create', [ProductController::class, 'create'])->name('products.create');
        Route::post('/products', [ProductController::class, 'store'])->name('products.store');
        Route::get('/products/{product}/edit', [ProductController::class, 'edit'])->name('products.edit');
        Route::put('/products/{product}', [ProductController::class, 'update'])->name('products.update');

        Route::get('/appointments', [AppointmentController::class, 'index'])->name('appointments.index');
    });

    Route::middleware('role:Super Administrator')->group(function () {
        Route::get('/users', [UserController::class, 'index'])->name('users.index');
        Route::patch('/users/{user}/roles', [UserController::class, 'updateRoles'])->name('users.roles');
        Route::patch('/users/{user}/faculty', [UserController::class, 'updateFaculty'])->name('users.faculty');

        Route::get('/settings', [SettingsController::class, 'index'])->name('settings.index');
        Route::patch('/settings', [SettingsController::class, 'update'])->name('settings.update');
    });

    Route::middleware('role:Super Administrator|Academic Administrator|Finance Officer')->group(function () {
        Route::get('/enrollments', [EnrollmentController::class, 'index'])->name('enrollments.index');

        Route::get('/product-orders', [ProductOrderController::class, 'index'])->name('product-orders.index');
        Route::patch('/product-orders/{order}/shipping', [ProductOrderController::class, 'updateShipping'])->name('product-orders.shipping');

        Route::get('/subscriptions', [SubscriptionController::class, 'index'])->name('subscriptions.index');
        Route::get('/referrals', [ReferralController::class, 'index'])->name('referrals.index');
    });

    Route::middleware('role:Super Administrator|Academic Administrator|Assessor')->group(function () {
        Route::get('/grading', [GradingController::class, 'index'])->name('grading.index');
        Route::get('/grading/{attempt}', [GradingController::class, 'show'])->name('grading.show');
        Route::post('/grading/{attempt}/grade', [GradingController::class, 'grade'])->name('grading.grade');
    });

    Route::middleware('role:Super Administrator|Academic Administrator|Support Officer')->group(function () {
        Route::get('/enquiries', [OrganisationEnquiryController::class, 'index'])->name('enquiries.index');
        Route::patch('/enquiries/{enquiry}/status', [OrganisationEnquiryController::class, 'updateStatus'])->name('enquiries.status');
    });
});
