import { Head, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { formatDate } from '@/lib/format';

const TONE = { confirmed: 'accent', cancelled: 'danger', completed: 'success' };

export default function Bookings({ bookings }) {
    function cancel(booking) {
        if (confirm('Cancel this booking?')) {
            router.delete(route('bookings.destroy', booking.id));
        }
    }

    return (
        <AppLayout title="My Bookings">
            <Head title="My Bookings" />

            {bookings.length === 0 ? (
                <div className="card p-10 text-center">
                    <p className="text-sm text-muted">You have no mentorship or consulting sessions booked.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {bookings.map((b) => (
                        <div key={b.id} className="card flex items-center justify-between gap-4 p-5">
                            <div>
                                <p className="font-medium text-text">{b.service_title}</p>
                                <p className="text-xs text-muted">with {b.faculty} &bull; {formatDate(b.starts_at, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <StatusPill tone={TONE[b.status] ?? 'neutral'}>{b.status}</StatusPill>
                                {b.status === 'confirmed' && (
                                    <button onClick={() => cancel(b)} className="text-sm font-medium text-danger hover:underline">Cancel</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </AppLayout>
    );
}
