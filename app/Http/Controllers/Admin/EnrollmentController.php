<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Enrollment;
use App\Models\Order;
use Inertia\Inertia;
use Inertia\Response;

class EnrollmentController extends Controller
{
    public function index(): Response
    {
        $orders = Order::with(['user', 'course'])->latest()->take(50)->get();
        $enrollments = Enrollment::with(['user', 'course'])->latest('enrolled_at')->take(50)->get();

        return Inertia::render('Admin/Enrollments/Index', [
            'orders' => $orders->map(fn (Order $o) => [
                'order_number' => $o->order_number,
                'learner' => $o->user->name,
                'course' => $o->course->title,
                'total' => $o->total,
                'currency' => $o->currency,
                'gateway' => $o->gateway,
                'status' => $o->status,
                'paid_at' => $o->paid_at?->toDateString(),
            ]),
            'enrollments' => $enrollments->map(fn (Enrollment $e) => [
                'learner' => $e->user->name,
                'course' => $e->course->title,
                'status' => $e->status,
                'source' => $e->source,
                'progress_percent' => $e->progress_percent,
                'enrolled_at' => $e->enrolled_at?->toDateString(),
            ]),
            'totals' => [
                'revenue' => (float) Order::where('status', 'paid')->sum('total'),
                'paidOrders' => Order::where('status', 'paid')->count(),
                'refundedOrders' => Order::where('status', 'refunded')->count(),
            ],
        ]);
    }
}
