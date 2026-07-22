import { Head, router, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatCurrency, formatDate } from '@/lib/format';

export default function AppointmentShow({ service, slots }) {
    const { auth, flash } = usePage().props;

    function book(slotId) {
        if (!auth.user) {
            router.visit(route('login'));
            return;
        }
        router.post(route('bookings.store', slotId));
    }

    return (
        <PublicLayout>
            <Head title={service.title} />

            <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
                <h1 className="font-display text-2xl font-bold text-text">{service.title}</h1>
                <p className="mt-1 text-sm text-primary">{service.faculty}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{service.description}</p>

                {flash?.success && <div className="mt-4 rounded-md bg-success-light px-4 py-3 text-sm text-success">{flash.success}</div>}
                {flash?.error && <div className="mt-4 rounded-md bg-danger-light px-4 py-3 text-sm text-danger">{flash.error}</div>}

                <div className="card mt-6 p-6">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted">Fee</span>
                        <span className="font-semibold text-text">{service.fee > 0 ? formatCurrency(service.fee, service.currency) : 'Free'}</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                        <span className="text-sm text-muted">Duration</span>
                        <span className="text-text">{service.duration_minutes} minutes</span>
                    </div>
                </div>

                <p className="mt-8 font-display font-semibold text-text">Available Sessions</p>
                {slots.length === 0 ? (
                    <p className="mt-2 text-sm text-muted">No upcoming sessions are open right now — check back soon.</p>
                ) : (
                    <div className="mt-4 space-y-2">
                        {slots.map((s) => (
                            <div key={s.id} className="card flex items-center justify-between p-4">
                                <span className="text-sm text-text">
                                    {formatDate(s.starts_at, { weekday: 'long', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                                </span>
                                <button onClick={() => book(s.id)} className="btn-primary">Book</button>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
