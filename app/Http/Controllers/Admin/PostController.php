<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Post;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PostController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Posts/Index', [
            'posts' => Post::with('author')->latest()->get()->map(fn (Post $p) => [
                'id' => $p->id,
                'title' => $p->title,
                'status' => $p->status,
                'category' => $p->category,
                'author' => $p->author->name,
                'published_at' => $p->published_at?->toDateString(),
            ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Posts/Edit', ['post' => null]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['author_id'] = Auth::id();
        $data['slug'] = Str::slug($data['title']).'-'.Str::random(4);
        if ($data['status'] === 'published') {
            $data['published_at'] = now();
        }

        $post = Post::create($data);
        AuditLog::record('post.created', $post);

        return redirect()->route('admin.posts.index')->with('success', 'Article created.');
    }

    public function edit(Post $post): Response
    {
        return Inertia::render('Admin/Posts/Edit', ['post' => $post]);
    }

    public function update(Request $request, Post $post): RedirectResponse
    {
        $data = $this->validated($request);
        if ($data['status'] === 'published' && $post->status !== 'published') {
            $data['published_at'] = now();
        }

        $post->update($data);
        AuditLog::record('post.updated', $post);

        return redirect()->route('admin.posts.index')->with('success', 'Article saved.');
    }

    public function destroy(Post $post): RedirectResponse
    {
        AuditLog::record('post.deleted', $post, ['title' => $post->title]);
        $post->delete();

        return back()->with('success', 'Article deleted.');
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'required|string|max:500',
            'body' => 'required|string',
            'category' => 'nullable|string|max:100',
            'status' => 'required|in:draft,published',
        ]);
    }
}
