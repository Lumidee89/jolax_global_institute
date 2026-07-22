import { Head, router, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatCurrency, formatDate } from '@/lib/format';

export default function EventShow({ event, isRegistered }) {
    const { auth, flash } = usePage().props;

    function register() {
        if (!auth.user) {
            router.visit(route('login'));
            return;
        }
        router.post(route('events.register', event.slug));
    }

    function unregister() {
        router.delete(route('events.unregister', event.slug));
    }

    return (
        <PublicLayout>
            <Head title={event.title} />

            <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
                <span className="pill bg-accent-light text-accent uppercase">{event.type}</span>
                <h1 className="mt-2 font-display text-3xl font-bold text-text">{event.title}</h1>
                <p className="mt-2 text-sm text-muted">
                    {formatDate(event.starts_at, { year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })} &bull; {event.location}
                </p>

                {flash?.success && <div className="mt-4 rounded-md bg-success-light px-4 py-3 text-sm text-success">{flash.success}</div>}
                {flash?.error && <div className="mt-4 rounded-md bg-danger-light px-4 py-3 text-sm text-danger">{flash.error}</div>}

                <div className="card mt-6 p-6">
                    <p className="text-sm leading-relaxed text-text/90">{event.description}</p>

                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                        <div>
                            <p className="text-xs uppercase text-muted">Fee</p>
                            <p className="font-semibold text-text">{event.fee > 0 ? formatCurrency(event.fee, event.currency) : 'Free'}</p>
                        </div>
                        {event.capacity && (
                            <div>
                                <p className="text-xs uppercase text-muted">Capacity</p>
                                <p className="font-semibold text-text">{event.confirmed_count} / {event.capacity}</p>
                            </div>
                        )}
                    </div>

                    {isRegistered ? (
                        <button onClick={unregister} className="btn-secondary mt-6 w-full">Cancel Registration</button>
                    ) : (
                        <button onClick={register} className="btn-primary mt-6 w-full">
                            {event.is_full ? 'Join Waiting List' : 'Register Now'}
                        </button>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
