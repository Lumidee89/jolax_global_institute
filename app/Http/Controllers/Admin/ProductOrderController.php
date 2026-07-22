<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\ProductOrder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductOrderController extends Controller
{
    public function index(): Response
    {
        $orders = ProductOrder::with(['user', 'product'])->latest()->get();

        return Inertia::render('Admin/Products/Orders', [
            'orders' => $orders->map(fn (ProductOrder $o) => [
                'id' => $o->id,
                'order_number' => $o->order_number,
                'buyer' => $o->user->name,
                'product' => $o->product->title,
                'type' => $o->product->type,
                'total' => $o->total,
                'currency' => $o->currency,
                'status' => $o->status,
                'shipping_status' => $o->shipping_status,
            ]),
        ]);
    }

    public function updateShipping(Request $request, ProductOrder $order): RedirectResponse
    {
        $data = $request->validate(['shipping_status' => 'required|in:pending,shipped,delivered']);
        $order->update($data);

        AuditLog::record('product_order.shipping_updated', $order, $data);

        return back()->with('success', 'Shipping status updated.');
    }
}
