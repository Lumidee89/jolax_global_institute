<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class EventsController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Public/Events/Index', [
            'events' => Event::upcoming()->get()->map(fn (Event $e) => [
                'title' => $e->title,
                'slug' => $e->slug,
                'type' => $e->type,
                'fee' => $e->fee,
                'currency' => $e->currency,
                'starts_at' => $e->starts_at,
                'location' => $e->location,
                'is_full' => $e->isFull(),
            ]),
        ]);
    }

    public function show(Event $event): Response
    {
        abort_unless($event->status === 'published', 404);

        $isRegistered = Auth::check()
            ? $event->registrations()->where('user_id', Auth::id())->exists()
            : false;

        return Inertia::render('Public/Events/Show', [
            'event' => [
                'id' => $event->id,
                'title' => $event->title,
                'slug' => $event->slug,
                'description' => $event->description,
                'type' => $event->type,
                'fee' => $event->fee,
                'currency' => $event->currency,
                'starts_at' => $event->starts_at,
                'ends_at' => $event->ends_at,
                'location' => $event->location,
                'capacity' => $event->capacity,
                'confirmed_count' => $event->confirmedCount(),
                'is_full' => $event->isFull(),
            ],
            'isRegistered' => $isRegistered,
        ]);
    }
}
