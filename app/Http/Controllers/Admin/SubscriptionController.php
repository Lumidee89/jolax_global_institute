<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Subscription;
use Inertia\Inertia;
use Inertia\Response;

class SubscriptionController extends Controller
{
    public function index(): Response
    {
        $subscriptions = Subscription::with('user')->latest()->take(100)->get();

        return Inertia::render('Admin/Subscriptions/Index', [
            'subscriptions' => $subscriptions->map(fn (Subscription $s) => [
                'learner' => $s->user->name,
                'email' => $s->user->email,
                'plan' => $s->plan,
                'amount' => $s->amount,
                'currency' => $s->currency,
                'status' => $s->status,
                'is_active' => $s->isActive(),
                'current_period_end' => $s->current_period_end->toDateString(),
            ]),
            'totals' => [
                'activeCount' => Subscription::where('current_period_end', '>', now())->count(),
                'revenue' => (float) Subscription::sum('amount'),
            ],
        ]);
    }
}
