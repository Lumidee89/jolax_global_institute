import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatDate } from '@/lib/format';

export default function Verify({ code, searched, result }) {
    const [value, setValue] = useState(code ?? '');
    const { app } = usePage().props;

    function submit(e) {
        e.preventDefault();
        router.get(route('verify.form'), { code: value }, { preserveState: true });
    }

    return (
        <PublicLayout>
            <Head title="Verify Certificate" />

            <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
                <p className="qualification-label text-center">Institutional Security</p>
                <h1 className="mt-2 text-center font-display text-3xl font-bold text-text">Verify a JGLC Certificate</h1>
                <p className="mt-3 text-center text-sm text-muted">
                    Enter the certificate verification code found on the credential or its QR code to confirm authenticity.
                </p>

                <form onSubmit={submit} className="card mt-8 flex gap-2 p-4">
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder="e.g. JGLC-8291-XX-901"
                        className="w-full rounded-md border-border text-sm uppercase focus:border-primary focus:ring-primary"
                    />
                    <button type="submit" className="btn-primary shrink-0">Verify</button>
                </form>

                {searched && (
                    <div className="mt-8">
                        {result ? (
                            <div className={`card p-6 ${result.valid ? 'border-success' : 'border-danger'}`}>
                                <div className="flex items-center justify-between">
                                    <p className="font-display text-lg font-semibold text-text">
                                        {result.valid ? 'Certificate Verified' : 'Certificate Revoked'}
                                    </p>
                                    <span className={`pill ${result.valid ? 'bg-success-light text-success' : 'bg-danger-light text-danger'}`}>
                                        {result.status}
                                    </span>
                                </div>
                                <dl className="mt-4 space-y-2 text-sm">
                                    <div className="flex justify-between border-t border-border pt-2">
                                        <dt className="text-muted">Learner</dt>
                                        <dd className="font-medium text-text">{result.learner_name}</dd>
                                    </div>
                                    <div className="flex justify-between border-t border-border pt-2">
                                        <dt className="text-muted">Qualification</dt>
                                        <dd className="text-right font-medium text-text">{result.course_title}</dd>
                                    </div>
                                    <div className="flex justify-between border-t border-border pt-2">
                                        <dt className="text-muted">Issued</dt>
                                        <dd className="font-medium text-text">{formatDate(result.issued_at)}</dd>
                                    </div>
                                    <div className="flex justify-between border-t border-border pt-2">
                                        <dt className="text-muted">Certificate No.</dt>
                                        <dd className="font-mono font-medium text-text">{result.certificate_number}</dd>
                                    </div>
                                </dl>
                                <p className="mt-4 text-xs text-muted">
                                    Issued by {app.name}. This page confirms validity only — no confidential learner
                                    data is disclosed.
                                </p>
                            </div>
                        ) : (
                            <div className="card border-danger p-6 text-center">
                                <p className="font-display font-semibold text-text">No certificate found</p>
                                <p className="mt-1 text-sm text-muted">Double-check the code and try again, or contact learner support.</p>
                            </div>
                        )}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
