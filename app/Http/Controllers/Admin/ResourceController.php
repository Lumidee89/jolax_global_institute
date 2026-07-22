<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\DigitalResource;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ResourceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Resources/Index', [
            'resources' => DigitalResource::latest()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Resources/Edit', ['resource' => null]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request, true);
        $data['file_path'] = $request->file('file')->store('resources', 'public');

        $resource = DigitalResource::create(collect($data)->except('file')->toArray());
        AuditLog::record('resource.created', $resource);

        return redirect()->route('admin.resources.index')->with('success', 'Resource added.');
    }

    public function edit(DigitalResource $resource): Response
    {
        return Inertia::render('Admin/Resources/Edit', ['resource' => $resource]);
    }

    public function update(Request $request, DigitalResource $resource): RedirectResponse
    {
        $data = $this->validated($request, false);

        if ($request->hasFile('file')) {
            $data['file_path'] = $request->file('file')->store('resources', 'public');
        }

        $resource->update(collect($data)->except('file')->toArray());
        AuditLog::record('resource.updated', $resource);

        return redirect()->route('admin.resources.index')->with('success', 'Resource saved.');
    }

    public function destroy(DigitalResource $resource): RedirectResponse
    {
        Storage::disk('public')->delete($resource->file_path);
        AuditLog::record('resource.deleted', $resource, ['title' => $resource->title]);
        $resource->delete();

        return back()->with('success', 'Resource deleted.');
    }

    private function validated(Request $request, bool $fileRequired): array
    {
        return $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'type' => 'required|in:white_paper,case_study,template,toolkit,research_publication,reading',
            'category' => 'nullable|string|max:100',
            'access_level' => 'required|in:public,registered,premium',
            'is_published' => 'boolean',
            'file' => ($fileRequired ? 'required' : 'nullable').'|file|max:20480',
        ]);
    }
}
