<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AppointmentBooking;
use Inertia\Inertia;
use Inertia\Response;

class AppointmentController extends Controller
{
    public function index(): Response
    {
        $bookings = AppointmentBooking::with(['user', 'slot.service.faculty'])->latest()->get();

        return Inertia::render('Admin/Appointments/Index', [
            'bookings' => $bookings->map(fn (AppointmentBooking $b) => [
                'id' => $b->id,
                'learner' => $b->user->name,
                'service' => $b->slot->service->title,
                'type' => $b->slot->service->type,
                'faculty' => $b->slot->service->faculty->name,
                'starts_at' => $b->slot->starts_at,
                'status' => $b->status,
                'amount_paid' => $b->amount_paid,
            ]),
        ]);
    }
}
