import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatCurrency } from '@/lib/format';

const COPY = {
    mentorship: {
        title: 'Leadership Mentorship',
        description: 'Connect with world-class practitioners to accelerate your professional journey through personalized guidance.',
    },
    consulting: {
        title: 'Individual Consulting',
        description: 'Book one-on-one strategic consulting sessions with JGLC faculty and practitioners.',
    },
};

export default function AppointmentsIndex({ type, services }) {
    const copy = COPY[type];

    return (
        <PublicLayout>
            <Head title={copy.title} />

            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <p className="qualification-label">Executive Dashboard</p>
                <h1 className="mt-2 font-display text-3xl font-bold text-text">{copy.title}</h1>
                <p className="mt-2 max-w-2xl text-sm text-muted">{copy.description}</p>

                {type === 'consulting' && (
                    <div className="card mt-6 flex flex-wrap items-center justify-between gap-3 bg-primary-light p-5">
                        <p className="text-sm text-primary">Looking for organisation-wide consulting rather than an individual session?</p>
                        <Link href={route('enquiries.create', 'consulting')} className="btn-primary shrink-0">Request Organisational Proposal</Link>
                    </div>
                )}

                {services.length === 0 ? (
                    <p className="mt-10 text-sm text-muted">No sessions are available yet — check back shortly.</p>
                ) : (
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((s) => (
                            <Link key={s.id} href={route('appointments.show', s.id)} className="card flex flex-col p-5 hover:border-primary">
                                <p className="font-display font-semibold text-text">{s.title}</p>
                                <p className="mt-1 text-sm text-primary">{s.faculty}</p>
                                <p className="mt-2 line-clamp-2 text-sm text-muted">{s.description}</p>
                                <div className="mt-auto flex items-center justify-between pt-4 text-sm">
                                    <span className="text-muted">{s.duration_minutes} min</span>
                                    <span className="font-semibold text-primary">{s.fee > 0 ? formatCurrency(s.fee, s.currency) : 'Free'}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
