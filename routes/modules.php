<?php

use App\Http\Controllers\AppointmentServiceController;
use App\Http\Controllers\BookstoreController;
use App\Http\Controllers\EventsController;
use App\Http\Controllers\FacultyController;
use App\Http\Controllers\InsightsController;
use App\Http\Controllers\Learner\BookingController;
use App\Http\Controllers\Learner\BookstoreCheckoutController;
use App\Http\Controllers\Learner\EventRegistrationController;
use App\Http\Controllers\OrganisationEnquiryController;
use App\Http\Controllers\ResourceLibraryController;
use Illuminate\Support\Facades\Route;

// Public
Route::get('/faculty', [FacultyController::class, 'index'])->name('faculty.index');
Route::get('/faculty/{user}', [FacultyController::class, 'show'])->name('faculty.show');

Route::get('/insights', [InsightsController::class, 'index'])->name('insights.index');
Route::get('/insights/{post:slug}', [InsightsController::class, 'show'])->name('insights.show');

Route::get('/events', [EventsController::class, 'index'])->name('events.index');
Route::get('/events/{event:slug}', [EventsController::class, 'show'])->name('events.show');

Route::get('/resources', [ResourceLibraryController::class, 'index'])->name('resources.index');

// Public resource downloads are gated inside the controller (some resources
// are public, others require auth) rather than at the route level.
Route::get('/resources/{resource}/download', [ResourceLibraryController::class, 'download'])->name('resources.download');

Route::get('/bookstore', [BookstoreController::class, 'index'])->name('bookstore.index');
Route::get('/bookstore/{product:slug}', [BookstoreController::class, 'show'])->name('bookstore.show');

// Mentorship (/appointments/mentorship) and Individual Consulting
// (/appointments/consulting) share the same booking primitive (PRD §11.3).
Route::get('/appointments/{type}', [AppointmentServiceController::class, 'index'])->name('appointments.index');
Route::get('/appointments/service/{service}', [AppointmentServiceController::class, 'show'])->name('appointments.show');

// Corporate Learning (/enquiries/corporate_learning) and Organisational
// Consulting (/enquiries/consulting) share the same lead-pipeline primitive.
Route::get('/enquiries/{type}', [OrganisationEnquiryController::class, 'create'])->name('enquiries.create');
Route::post('/enquiries/{type}', [OrganisationEnquiryController::class, 'store'])->name('enquiries.store');

// Learner
Route::middleware('auth')->group(function () {
    Route::post('/events/{event:slug}/register', [EventRegistrationController::class, 'store'])->name('events.register');
    Route::delete('/events/{event:slug}/register', [EventRegistrationController::class, 'destroy'])->name('events.unregister');

    Route::get('/bookstore-orders', [BookstoreCheckoutController::class, 'index'])->name('bookstore.orders.index');
    Route::get('/bookstore/{product:slug}/checkout', [BookstoreCheckoutController::class, 'show'])->name('bookstore.checkout');
    Route::post('/bookstore/{product:slug}/checkout', [BookstoreCheckoutController::class, 'process'])->name('bookstore.process');
    Route::get('/bookstore-orders/{order}/receipt', [BookstoreCheckoutController::class, 'receipt'])->name('bookstore.orders.receipt');
    Route::get('/bookstore-orders/{order}/download', [BookstoreCheckoutController::class, 'download'])->name('bookstore.orders.download');

    Route::get('/bookings', [BookingController::class, 'index'])->name('bookings.index');
    Route::post('/appointments/slots/{slot}/book', [BookingController::class, 'store'])->name('bookings.store');
    Route::delete('/bookings/{booking}', [BookingController::class, 'destroy'])->name('bookings.destroy');
});
