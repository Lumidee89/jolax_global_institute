<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Models\AppointmentService;
use App\Models\AppointmentSlot;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AppointmentSlotController extends Controller
{
    public function store(Request $request, AppointmentService $service): RedirectResponse
    {
        abort_unless($service->faculty_id === Auth::id(), 403);

        $data = $request->validate([
            'starts_at' => 'required|date|after:now',
            'duration_minutes' => 'nullable|integer|min:5',
            'capacity' => 'required|integer|min:1',
        ]);

        $duration = $data['duration_minutes'] ?? $service->duration_minutes;

        AppointmentSlot::create([
            'appointment_service_id' => $service->id,
            'starts_at' => $data['starts_at'],
            'ends_at' => Carbon::parse($data['starts_at'])->addMinutes($duration),
            'capacity' => $data['capacity'],
        ]);

        return back()->with('success', 'Slot added.');
    }

    public function destroy(AppointmentSlot $slot): RedirectResponse
    {
        abort_unless($slot->service->faculty_id === Auth::id(), 403);
        abort_if($slot->bookings()->where('status', 'confirmed')->exists(), 422, 'Cannot remove a slot with confirmed bookings.');

        $slot->delete();

        return back()->with('success', 'Slot removed.');
    }
}
