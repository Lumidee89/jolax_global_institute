<?php

namespace App\Services;

use App\Models\Certificate;
use App\Models\Enrollment;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class CertificateService
{
    public function issueFor(Enrollment $enrollment): Certificate
    {
        $existing = $enrollment->certificate;
        if ($existing && $existing->isValid()) {
            return $existing;
        }

        $enrollment->loadMissing(['user', 'course']);

        $certificate = $existing ?? new Certificate(['enrollment_id' => $enrollment->id]);
        $certificate->certificate_number ??= $this->generateCertificateNumber($enrollment);
        $certificate->verification_code ??= $this->generateVerificationCode();
        $certificate->status = 'active';
        $certificate->issued_at = $certificate->issued_at ?? now();
        $certificate->save();

        $pdfPath = $this->renderPdf($certificate, $enrollment);
        $certificate->update(['pdf_path' => $pdfPath]);

        return $certificate;
    }

    private function renderPdf(Certificate $certificate, Enrollment $enrollment): string
    {
        $pdf = Pdf::loadView('certificates.pdf', [
            'certificate' => $certificate,
            'learnerName' => $enrollment->user->name,
            'courseTitle' => $enrollment->course->title,
            'issuedAt' => $certificate->issued_at,
        ])->setPaper('a4', 'landscape');

        $path = "certificates/{$certificate->certificate_number}.pdf";
        Storage::disk('public')->put($path, $pdf->output());

        return $path;
    }

    private function generateCertificateNumber(Enrollment $enrollment): string
    {
        do {
            $number = sprintf('JGLC-%s-%s-%s', now()->year, $enrollment->course->code, Str::upper(Str::random(6)));
        } while (Certificate::where('certificate_number', $number)->exists());

        return $number;
    }

    private function generateVerificationCode(): string
    {
        do {
            $code = Str::upper(Str::random(10));
        } while (Certificate::where('verification_code', $code)->exists());

        return $code;
    }
}
