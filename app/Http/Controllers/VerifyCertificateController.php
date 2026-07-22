<?php

namespace App\Http\Controllers;

use App\Models\Certificate;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class VerifyCertificateController extends Controller
{
    public function show(Request $request, ?string $code = null): Response
    {
        $code = $code ?? $request->string('code')->trim()->value();
        $result = null;
        $searched = false;

        if ($code) {
            $searched = true;
            $certificate = Certificate::where('verification_code', strtoupper($code))
                ->with(['enrollment.user', 'enrollment.course'])
                ->first();

            if ($certificate) {
                $result = [
                    'valid' => $certificate->isValid(),
                    'certificate_number' => $certificate->certificate_number,
                    'learner_name' => $certificate->enrollment->user->name,
                    'course_title' => $certificate->enrollment->course->title,
                    'issued_at' => $certificate->issued_at?->toDateString(),
                    'status' => $certificate->status,
                ];
            }
        }

        return Inertia::render('Public/Verify', [
            'code' => $code,
            'searched' => $searched,
            'result' => $result,
        ]);
    }
}
