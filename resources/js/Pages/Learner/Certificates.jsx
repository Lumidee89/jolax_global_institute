import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { formatDate } from '@/lib/format';

export default function Certificates({ certificates }) {
    return (
        <AppLayout title="My Credentials">
            <Head title="Certificates" />

            {certificates.length === 0 ? (
                <div className="card p-10 text-center">
                    <p className="text-sm text-muted">You haven&rsquo;t earned any certificates yet — complete a course to unlock one.</p>
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {certificates.map((cert) => (
                        <div key={cert.id} className="card overflow-hidden">
                            <div className="h-1.5 bg-primary" />
                            <div className="p-5">
                                <p className="qualification-label">Professional Certificate in</p>
                                <p className="mt-1 font-display font-semibold text-text">
                                    {cert.course_title.replace('Professional Certificate in ', '')}
                                </p>
                                <p className="mt-1 text-xs text-muted">Issued {formatDate(cert.issued_at)}</p>
                                <p className="mt-1 font-mono text-xs text-muted">{cert.certificate_number}</p>

                                <div className="mt-4 flex flex-col gap-2">
                                    <a href={route('certificates.download', cert.id)} className="btn-primary">
                                        Download PDF
                                    </a>
                                    <a
                                        href={route('verify.show', cert.verification_code)}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn-secondary"
                                    >
                                        Share Verification Link
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </AppLayout>
    );
}
