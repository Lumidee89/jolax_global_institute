import { Head, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';
import { formatCurrency } from '@/lib/format';

export default function AdminEventRegistrations({ event, registrations }) {
    const { auth } = usePage().props;

    return (
        <StaffLayout title={`Attendees — ${event.title}`} eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title={`Attendees — ${event.title}`} />

            <div className="card overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Attended</th>
                            <th className="p-4">Paid</th>
                        </tr>
                    </thead>
                    <tbody>
                        {registrations.map((r) => (
                            <tr key={r.id} className="border-b border-border last:border-0">
                                <td className="p-4">{r.name}</td>
                                <td className="p-4">{r.email}</td>
                                <td className="p-4"><StatusPill tone={r.status === 'confirmed' ? 'success' : 'warning'}>{r.status}</StatusPill></td>
                                <td className="p-4">{r.attended ? 'Yes' : 'No'}</td>
                                <td className="p-4">{r.amount_paid > 0 ? formatCurrency(r.amount_paid) : '—'}</td>
                            </tr>
                        ))}
                        {registrations.length === 0 && (
                            <tr><td colSpan={5} className="p-6 text-center text-sm text-muted">No registrations yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </StaffLayout>
    );
}
