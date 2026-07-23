<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Products/Index', [
            'products' => Product::withCount('orders')->latest()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Products/Edit', ['product' => null]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['slug'] = Str::slug($data['title']).'-'.Str::random(4);

        if ($request->hasFile('file')) {
            $data['file_path'] = $request->file('file')->store('products', 'public');
        }

        $product = Product::create(collect($data)->except('file')->toArray());
        AuditLog::record('product.created', $product);

        return redirect()->route('admin.products.index')->with('success', 'Product added.');
    }

    public function edit(Product $product): Response
    {
        return Inertia::render('Admin/Products/Edit', ['product' => $product]);
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $data = $this->validated($request);

        if ($request->hasFile('file')) {
            $data['file_path'] = $request->file('file')->store('products', 'public');
        }

        $product->update(collect($data)->except('file')->toArray());
        AuditLog::record('product.updated', $product);

        return redirect()->route('admin.products.index')->with('success', 'Product saved.');
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'type' => 'required|in:digital,physical',
            'price' => 'required|numeric|min:0',
            'stock' => 'nullable|integer|min:0',
            'shipping_cost' => 'nullable|numeric|min:0',
            'is_published' => 'boolean',
            'file' => 'nullable|file|max:51200',
        ]);

        $data['currency'] = 'USD';

        return $data;
    }
}
