<?php

namespace App\Http\Controllers;

use App\Models\AppointmentService;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class AppointmentServiceController extends Controller
{
    /**
     * Shared page for Mentorship and Individual Consulting (PRD §11.3) — both
     * are the same booking primitive (AppointmentService/Slot/Booking),
     * filtered by $type.
     */
    public function index(string $type): Response
    {
        if (! in_array($type, ['mentorship', 'consulting'], true)) {
            throw new NotFoundHttpException();
        }

        $services = AppointmentService::active()->where('type', $type)->with('faculty')->get();

        return Inertia::render('Public/Appointments/Index', [
            'type' => $type,
            'services' => $services->map(fn (AppointmentService $s) => [
                'id' => $s->id,
                'title' => $s->title,
                'description' => $s->description,
                'fee' => $s->fee,
                'currency' => $s->currency,
                'duration_minutes' => $s->duration_minutes,
                'faculty' => $s->faculty->name,
                'faculty_headline' => $s->faculty->headline,
            ]),
        ]);
    }

    public function show(AppointmentService $service): Response
    {
        abort_unless($service->is_active, 404);

        $slots = $service->slots()
            ->where('starts_at', '>', now())
            ->orderBy('starts_at')
            ->get()
            ->filter(fn ($slot) => $slot->isAvailable());

        return Inertia::render('Public/Appointments/Show', [
            'service' => [
                'id' => $service->id,
                'type' => $service->type,
                'title' => $service->title,
                'description' => $service->description,
                'fee' => $service->fee,
                'currency' => $service->currency,
                'duration_minutes' => $service->duration_minutes,
                'faculty' => $service->faculty->name,
            ],
            'slots' => $slots->values()->map(fn ($slot) => [
                'id' => $slot->id,
                'starts_at' => $slot->starts_at,
                'ends_at' => $slot->ends_at,
            ]),
        ]);
    }
}
