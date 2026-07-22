import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';

const TONE = { new: 'warning', contacted: 'accent', proposal_sent: 'accent', won: 'success', lost: 'danger' };

export default function AdminEnquiriesIndex({ enquiries, statuses }) {
    const { auth } = usePage().props;
    const [filter, setFilter] = useState('all');

    const visible = filter === 'all' ? enquiries : enquiries.filter((e) => e.type === filter);

    function updateStatus(enquiry, status) {
        router.patch(route('admin.enquiries.status', enquiry.id), { status }, { preserveScroll: true });
    }

    return (
        <StaffLayout title="Institutional Enquiries" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Enquiries" />

            <div className="mb-4 flex gap-2">
                {[['all', 'All'], ['corporate_learning', 'Corporate Learning'], ['consulting', 'Consulting']].map(([key, label]) => (
                    <button key={key} onClick={() => setFilter(key)} className={`pill border ${filter === key ? 'border-primary bg-primary-light text-primary' : 'border-border text-muted'}`}>
                        {label}
                    </button>
                ))}
            </div>

            <div className="space-y-4">
                {visible.map((e) => (
                    <div key={e.id} className="card p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <p className="qualification-label">{e.type === 'corporate_learning' ? 'Corporate Learning' : 'Consulting'}</p>
                                <p className="mt-1 font-medium text-text">{e.organisation_name}</p>
                                <p className="text-xs text-muted">{e.contact_name} &bull; {e.contact_email}</p>
                            </div>
                            <select
                                value={e.status}
                                onChange={(ev) => updateStatus(e, ev.target.value)}
                                className="rounded-md border-border text-xs focus:border-primary focus:ring-primary"
                            >
                                {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <p className="mt-3 text-sm text-text/80">{e.message}</p>
                        <div className="mt-3 flex items-center gap-3 border-t border-border pt-3">
                            <StatusPill tone={TONE[e.status] ?? 'neutral'}>{e.status}</StatusPill>
                            <span className="text-xs text-muted">Received {e.created_at}</span>
                            {e.handler && <span className="text-xs text-muted">&bull; Handled by {e.handler}</span>}
                        </div>
                    </div>
                ))}
                {visible.length === 0 && (
                    <div className="card p-10 text-center text-sm text-muted">No enquiries yet.</div>
                )}
            </div>
        </StaffLayout>
    );
}
