<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Event;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class EventController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Events/Index', [
            'events' => Event::withCount('registrations')->orderByDesc('starts_at')->get()->map(fn (Event $e) => [
                'id' => $e->id,
                'title' => $e->title,
                'type' => $e->type,
                'status' => $e->status,
                'starts_at' => $e->starts_at,
                'capacity' => $e->capacity,
                'registrations_count' => $e->registrations_count,
                'fee' => $e->fee,
                'currency' => $e->currency,
            ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Events/Edit', ['event' => null]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['slug'] = Str::slug($data['title']).'-'.Str::random(4);

        $event = Event::create($data);
        AuditLog::record('event.created', $event);

        return redirect()->route('admin.events.index')->with('success', 'Event created.');
    }

    public function edit(Event $event): Response
    {
        return Inertia::render('Admin/Events/Edit', ['event' => $event]);
    }

    public function update(Request $request, Event $event): RedirectResponse
    {
        $event->update($this->validated($request));
        AuditLog::record('event.updated', $event);

        return redirect()->route('admin.events.index')->with('success', 'Event saved.');
    }

    public function registrations(Event $event): Response
    {
        return Inertia::render('Admin/Events/Registrations', [
            'event' => ['id' => $event->id, 'title' => $event->title],
            'registrations' => $event->registrations()->with('user')->get()->map(fn ($r) => [
                'id' => $r->id,
                'name' => $r->user->name,
                'email' => $r->user->email,
                'status' => $r->status,
                'attended' => $r->attended,
                'amount_paid' => $r->amount_paid,
            ]),
        ]);
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'type' => 'required|in:webinar,masterclass,conference,workshop',
            'fee' => 'required|numeric|min:0',
            'starts_at' => 'required|date',
            'ends_at' => 'nullable|date|after:starts_at',
            'location' => 'nullable|string|max:255',
            'capacity' => 'nullable|integer|min:1',
            'status' => 'required|in:draft,published,cancelled,completed',
        ]);

        $data['currency'] = 'USD';

        return $data;
    }
}
