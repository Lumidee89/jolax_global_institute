<?php

namespace App\Http\Controllers\Learner;

use App\Http\Controllers\Controller;
use App\Models\Certificate;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class CertificateController extends Controller
{
    public function index(): Response
    {
        $certificates = Certificate::whereHas('enrollment', fn ($q) => $q->where('user_id', Auth::id()))
            ->with('enrollment.course')
            ->latest('issued_at')
            ->get()
            ->map(fn (Certificate $c) => [
                'id' => $c->id,
                'certificate_number' => $c->certificate_number,
                'verification_code' => $c->verification_code,
                'status' => $c->status,
                'issued_at' => $c->issued_at?->toDateString(),
                'course_title' => $c->enrollment->course->title,
            ]);

        return Inertia::render('Learner/Certificates', ['certificates' => $certificates]);
    }

    public function download(Certificate $certificate): StreamedResponse
    {
        $certificate->loadMissing('enrollment');
        abort_unless($certificate->enrollment->user_id === Auth::id(), 403);
        abort_unless($certificate->pdf_path && Storage::disk('public')->exists($certificate->pdf_path), 404);

        return Storage::disk('public')->download($certificate->pdf_path, "{$certificate->certificate_number}.pdf");
    }
}
