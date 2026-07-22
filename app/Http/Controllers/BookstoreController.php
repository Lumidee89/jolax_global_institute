<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class BookstoreController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Public/Bookstore/Index', [
            'products' => Product::published()->orderBy('title')->get()->map(fn (Product $p) => [
                'title' => $p->title,
                'slug' => $p->slug,
                'description' => $p->description,
                'type' => $p->type,
                'price' => $p->price,
                'currency' => $p->currency,
                'in_stock' => $p->inStock(),
            ]),
        ]);
    }

    public function show(Product $product): Response
    {
        abort_unless($product->is_published, 404);

        return Inertia::render('Public/Bookstore/Show', [
            'product' => [
                'title' => $product->title,
                'slug' => $product->slug,
                'description' => $product->description,
                'type' => $product->type,
                'price' => $product->price,
                'currency' => $product->currency,
                'shipping_cost' => $product->shipping_cost,
                'in_stock' => $product->inStock(),
            ],
        ]);
    }
}
