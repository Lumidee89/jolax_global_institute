<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\OrganisationEnquiry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class OrganisationEnquiryController extends Controller
{
    private const STATUSES = ['new', 'contacted', 'proposal_sent', 'won', 'lost'];

    public function index(): Response
    {
        return Inertia::render('Admin/Enquiries/Index', [
            'enquiries' => OrganisationEnquiry::with('handler')->latest()->get()->map(fn (OrganisationEnquiry $e) => [
                'id' => $e->id,
                'type' => $e->type,
                'organisation_name' => $e->organisation_name,
                'contact_name' => $e->contact_name,
                'contact_email' => $e->contact_email,
                'message' => $e->message,
                'status' => $e->status,
                'handler' => $e->handler?->name,
                'created_at' => $e->created_at->toDateString(),
            ]),
            'statuses' => self::STATUSES,
        ]);
    }

    public function updateStatus(Request $request, OrganisationEnquiry $enquiry): RedirectResponse
    {
        $data = $request->validate(['status' => 'required|in:'.implode(',', self::STATUSES)]);

        $enquiry->update([...$data, 'handled_by' => Auth::id()]);
        AuditLog::record('enquiry.status_changed', $enquiry, $data);

        return back()->with('success', 'Enquiry updated.');
    }
}
