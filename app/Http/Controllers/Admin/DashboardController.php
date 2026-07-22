<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Order;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalLearners' => User::role('Learner')->count(),
                'activeCourses' => Course::where('status', 'published')->count(),
                'totalEnrolments' => Enrollment::count(),
                'revenue' => (float) Order::where('status', 'paid')->sum('total'),
            ],
            'recentOrders' => Order::with(['user', 'course'])->latest()->take(6)->get()->map(fn (Order $o) => [
                'order_number' => $o->order_number,
                'learner' => $o->user->name,
                'course' => $o->course->title,
                'total' => $o->total,
                'currency' => $o->currency,
                'status' => $o->status,
            ]),
        ]);
    }
}
