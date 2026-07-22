import { Head, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';
import { formatCurrency, formatDate } from '@/lib/format';

const TONE = { confirmed: 'accent', cancelled: 'danger', completed: 'success' };

export default function AdminAppointmentsIndex({ bookings }) {
    const { auth } = usePage().props;

    return (
        <StaffLayout title="Mentorship &amp; Consulting Bookings" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Bookings" />

            <div className="card overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Learner</th>
                            <th className="p-4">Service</th>
                            <th className="p-4">Faculty</th>
                            <th className="p-4">When</th>
                            <th className="p-4">Paid</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((b) => (
                            <tr key={b.id} className="border-b border-border last:border-0">
                                <td className="p-4">{b.learner}</td>
                                <td className="p-4">{b.service} <span className="text-xs text-muted">({b.type})</span></td>
                                <td className="p-4">{b.faculty}</td>
                                <td className="p-4">{formatDate(b.starts_at, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</td>
                                <td className="p-4">{b.amount_paid > 0 ? formatCurrency(b.amount_paid) : '—'}</td>
                                <td className="p-4"><StatusPill tone={TONE[b.status] ?? 'neutral'}>{b.status}</StatusPill></td>
                            </tr>
                        ))}
                        {bookings.length === 0 && (
                            <tr><td colSpan={6} className="p-6 text-center text-sm text-muted">No bookings yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </StaffLayout>
    );
}
