import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { formatCurrency, formatDate } from '@/lib/format';

export default function EventsIndex({ events }) {
    return (
        <PublicLayout>
            <Head title="Events" />

            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <p className="qualification-label">Featured Masterclass</p>
                <h1 className="mt-2 font-display text-3xl font-bold text-text">Events</h1>
                <p className="mt-2 max-w-2xl text-sm text-muted">Webinars, masterclasses, and conferences from JGLC faculty and partners.</p>

                {events.length === 0 ? (
                    <p className="mt-10 text-sm text-muted">No events scheduled yet — check back shortly.</p>
                ) : (
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {events.map((e) => (
                            <Link key={e.slug} href={route('events.show', e.slug)} className="card flex flex-col p-5 hover:border-primary">
                                <span className="pill bg-accent-light text-accent uppercase">{e.type}</span>
                                <p className="mt-3 font-display font-semibold text-text">{e.title}</p>
                                <p className="mt-2 text-sm text-muted">{formatDate(e.starts_at, { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</p>
                                <p className="text-sm text-muted">{e.location}</p>
                                <div className="mt-auto flex items-center justify-between pt-3">
                                    <span className="font-semibold text-primary">{e.fee > 0 ? formatCurrency(e.fee, e.currency) : 'Free'}</span>
                                    {e.is_full && <StatusPill tone="warning">Waitlist</StatusPill>}
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
