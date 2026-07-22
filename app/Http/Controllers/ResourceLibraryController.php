<?php

namespace App\Http\Controllers;

use App\Models\DigitalResource;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ResourceLibraryController extends Controller
{
    public function index(): Response
    {
        $user = Auth::user();
        $resources = DigitalResource::published()->orderByDesc('created_at')->get();

        return Inertia::render('Public/Resources/Index', [
            'resources' => $resources->map(fn (DigitalResource $r) => [
                'id' => $r->id,
                'title' => $r->title,
                'description' => $r->description,
                'type' => $r->type,
                'category' => $r->category,
                'access_level' => $r->access_level,
                'accessible' => $r->isAccessibleTo($user),
            ]),
        ]);
    }

    public function download(DigitalResource $resource): StreamedResponse
    {
        abort_unless($resource->is_published, 404);
        abort_unless($resource->isAccessibleTo(Auth::user()), 403, 'Sign in to access this resource.');
        abort_unless(Storage::disk('public')->exists($resource->file_path), 404);

        return Storage::disk('public')->download($resource->file_path, $resource->title);
    }
}
