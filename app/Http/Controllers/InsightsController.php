<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class InsightsController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Post::published()->with('author')->orderByDesc('published_at');

        if ($category = $request->string('category')->value()) {
            $query->where('category', $category);
        }

        return Inertia::render('Public/Insights/Index', [
            'posts' => $query->paginate(9)->withQueryString()->through(fn (Post $p) => [
                'title' => $p->title,
                'slug' => $p->slug,
                'excerpt' => $p->excerpt,
                'category' => $p->category,
                'author' => $p->author->name,
                'published_at' => $p->published_at?->toDateString(),
            ]),
            'categories' => Post::published()->whereNotNull('category')->distinct()->pluck('category'),
            'currentCategory' => $category ?? '',
        ]);
    }

    public function show(Post $post): Response
    {
        abort_unless($post->status === 'published', 404);

        return Inertia::render('Public/Insights/Show', [
            'post' => [
                'title' => $post->title,
                'body' => $post->body,
                'category' => $post->category,
                'author' => $post->author->name,
                'published_at' => $post->published_at?->toDateString(),
            ],
        ]);
    }
}
