import { Head, Link, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';
import { formatCurrency, formatDate } from '@/lib/format';

const TONE = { published: 'success', draft: 'neutral', cancelled: 'danger', completed: 'accent' };

export default function AdminEventsIndex({ events }) {
    const { auth } = usePage().props;

    return (
        <StaffLayout title="Events" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Events" />

            <div className="mb-4 flex justify-end">
                <Link href={route('admin.events.create')} className="btn-primary">+ New Event</Link>
            </div>

            <div className="card overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Event</th>
                            <th className="p-4">Date</th>
                            <th className="p-4">Fee</th>
                            <th className="p-4">Registrations</th>
                            <th className="p-4">Status</th>
                            <th className="p-4"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map((e) => (
                            <tr key={e.id} className="border-b border-border last:border-0">
                                <td className="p-4 font-medium text-text">{e.title}</td>
                                <td className="p-4">{formatDate(e.starts_at)}</td>
                                <td className="p-4">{e.fee > 0 ? formatCurrency(e.fee, e.currency) : 'Free'}</td>
                                <td className="p-4">{e.registrations_count}{e.capacity ? ` / ${e.capacity}` : ''}</td>
                                <td className="p-4"><StatusPill tone={TONE[e.status] ?? 'neutral'}>{e.status}</StatusPill></td>
                                <td className="p-4">
                                    <div className="flex gap-3">
                                        <Link href={route('admin.events.edit', e.id)} className="text-sm font-medium text-primary hover:underline">Edit</Link>
                                        <Link href={route('admin.events.registrations', e.id)} className="text-sm font-medium text-primary hover:underline">Attendees</Link>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {events.length === 0 && (
                            <tr><td colSpan={6} className="p-6 text-center text-sm text-muted">No events yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </StaffLayout>
    );
}
