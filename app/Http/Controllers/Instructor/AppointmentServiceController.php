<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Models\AppointmentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class AppointmentServiceController extends Controller
{
    public function index(): Response
    {
        $services = AppointmentService::where('faculty_id', Auth::id())
            ->withCount(['slots'])
            ->get();

        return Inertia::render('Instructor/Appointments/Index', [
            'services' => $services->map(fn (AppointmentService $s) => [
                'id' => $s->id,
                'type' => $s->type,
                'title' => $s->title,
                'fee' => $s->fee,
                'currency' => $s->currency,
                'duration_minutes' => $s->duration_minutes,
                'is_active' => $s->is_active,
                'slots_count' => $s->slots_count,
            ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Instructor/Appointments/Edit', ['service' => null]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['faculty_id'] = Auth::id();

        AppointmentService::create($data);

        return redirect()->route('instructor.appointments.index')->with('success', 'Service created.');
    }

    public function edit(AppointmentService $service): Response
    {
        abort_unless($service->faculty_id === Auth::id(), 403);
        $service->load(['slots' => fn ($q) => $q->orderBy('starts_at')]);

        return Inertia::render('Instructor/Appointments/Edit', ['service' => $service]);
    }

    public function update(Request $request, AppointmentService $service): RedirectResponse
    {
        abort_unless($service->faculty_id === Auth::id(), 403);
        $service->update($this->validated($request));

        return back()->with('success', 'Service saved.');
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'type' => 'required|in:mentorship,consulting',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'fee' => 'required|numeric|min:0',
            'duration_minutes' => 'required|integer|min:5',
            'is_active' => 'boolean',
        ]);

        $data['currency'] = 'USD';

        return $data;
    }
}
