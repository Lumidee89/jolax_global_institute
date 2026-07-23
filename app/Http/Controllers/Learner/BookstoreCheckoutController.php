<?php

namespace App\Http\Controllers\Learner;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductOrder;
use App\Payments\ChargeRequest;
use App\Payments\PaymentManager;
use App\Services\ReferralService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class BookstoreCheckoutController extends Controller
{
    public function __construct(private readonly PaymentManager $payments, private readonly ReferralService $referrals)
    {
    }

    public function show(Product $product): Response
    {
        abort_unless($product->is_published && $product->inStock(), 404);

        return Inertia::render('Learner/Bookstore/Checkout', [
            'product' => [
                'title' => $product->title,
                'slug' => $product->slug,
                'type' => $product->type,
                'price' => $product->price,
                'currency' => $product->currency,
                'shipping_cost' => $product->shipping_cost,
            ],
            'gateways' => $this->payments->available(),
        ]);
    }

    public function process(Request $request, Product $product): RedirectResponse
    {
        abort_unless($product->is_published && $product->inStock(), 404);

        $data = $request->validate([
            'gateway' => 'required|string',
            'shipping_address' => $product->isPhysical() ? 'required|string|max:1000' : 'nullable|string',
        ]);

        $total = (float) $product->price + (float) ($product->isPhysical() ? $product->shipping_cost ?? 0 : 0);

        $order = ProductOrder::create([
            'order_number' => 'BK-'.Str::upper(Str::random(10)),
            'user_id' => Auth::id(),
            'product_id' => $product->id,
            'total' => $total,
            'currency' => $product->currency,
            'gateway' => $data['gateway'],
            'shipping_address' => $data['shipping_address'] ?? null,
            'shipping_status' => $product->isPhysical() ? 'pending' : 'not_applicable',
        ]);

        $result = $this->payments->get($data['gateway'])->charge(new ChargeRequest(
            amount: $total,
            currency: $product->currency,
            reference: $order->order_number,
            description: $product->title,
        ));

        if (! $result->success) {
            $order->update(['status' => 'failed']);

            return back()->with('error', $result->message ?? 'Payment could not be completed.');
        }

        $order->update([
            'status' => 'paid',
            'gateway_reference' => $result->reference,
            'paid_at' => now(),
        ]);

        if ($product->isPhysical() && $product->stock !== null) {
            $product->decrement('stock');
        }

        $this->referrals->rewardFirstPayment(Auth::user(), "Bookstore purchase: {$product->title}");

        return redirect()->route('bookstore.orders.receipt', $order->id);
    }

    public function index(): Response
    {
        $orders = ProductOrder::where('user_id', Auth::id())->with('product')->latest()->get();

        return Inertia::render('Learner/Bookstore/Index', [
            'orders' => $orders->map(fn (ProductOrder $o) => [
                'id' => $o->id,
                'order_number' => $o->order_number,
                'product' => ['title' => $o->product->title, 'type' => $o->product->type],
                'total' => $o->total,
                'currency' => $o->currency,
                'status' => $o->status,
                'shipping_status' => $o->shipping_status,
                'can_download' => $o->status === 'paid' && $o->product->type === 'digital',
            ]),
        ]);
    }

    public function receipt(ProductOrder $order): Response
    {
        abort_unless($order->user_id === Auth::id(), 403);

        return Inertia::render('Learner/Bookstore/Receipt', [
            'order' => [
                'order_number' => $order->order_number,
                'total' => $order->total,
                'currency' => $order->currency,
                'status' => $order->status,
                'product' => ['title' => $order->product->title, 'type' => $order->product->type],
            ],
        ]);
    }

    public function download(ProductOrder $order): StreamedResponse
    {
        abort_unless($order->user_id === Auth::id(), 403);
        abort_unless($order->status === 'paid', 403);
        $order->loadMissing('product');
        abort_unless($order->product->type === 'digital' && $order->product->file_path, 404);
        abort_unless(Storage::disk('public')->exists($order->product->file_path), 404);

        return Storage::disk('public')->download($order->product->file_path, $order->product->title);
    }
}
