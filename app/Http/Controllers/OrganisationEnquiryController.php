<?php

namespace App\Http\Controllers;

use App\Models\OrganisationEnquiry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class OrganisationEnquiryController extends Controller
{
    /**
     * Shared lead-generation pipeline for Corporate Learning and
     * Organisational Consulting (PRD §11.3/§14) — organisations submit
     * needs rather than self-book, unlike individual Mentorship/Consulting.
     */
    public function create(string $type): Response
    {
        if (! in_array($type, ['corporate_learning', 'consulting'], true)) {
            throw new NotFoundHttpException();
        }

        return Inertia::render('Public/OrganisationEnquiry', ['type' => $type]);
    }

    public function store(Request $request, string $type): RedirectResponse
    {
        if (! in_array($type, ['corporate_learning', 'consulting'], true)) {
            throw new NotFoundHttpException();
        }

        $data = $request->validate([
            'organisation_name' => 'required|string|max:255',
            'industry' => 'nullable|string|max:100',
            'contact_name' => 'required|string|max:255',
            'contact_email' => 'required|email|max:255',
            'contact_phone' => 'nullable|string|max:50',
            'message' => 'required|string|max:5000',
            'document' => 'nullable|file|max:10240',
        ]);

        if ($request->hasFile('document')) {
            $data['document_path'] = $request->file('document')->store('enquiries', 'public');
        }

        OrganisationEnquiry::create([
            ...collect($data)->except('document')->toArray(),
            'type' => $type,
        ]);

        return back()->with('success', 'Thank you — our team will be in touch shortly to discuss your requirements.');
    }
}
