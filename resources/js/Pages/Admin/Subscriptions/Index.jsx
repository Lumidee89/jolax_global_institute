import { Head, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatTile from '@/Components/Shared/StatTile';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';
import { formatCurrency } from '@/lib/format';

export default function AdminSubscriptionsIndex({ subscriptions, totals }) {
    const { auth } = usePage().props;

    return (
        <StaffLayout title="Subscriptions" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Subscriptions" />

            <div className="grid gap-4 sm:grid-cols-2">
                <StatTile label="Active Subscribers" value={totals.activeCount} accent="success" />
                <StatTile label="Lifetime Revenue (USD)" value={formatCurrency(totals.revenue)} accent="primary" />
            </div>

            <div className="card mt-6 overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Learner</th>
                            <th className="p-4">Plan</th>
                            <th className="p-4">Amount</th>
                            <th className="p-4">Renews / Expires</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {subscriptions.map((s, i) => (
                            <tr key={i} className="border-b border-border last:border-0">
                                <td className="p-4">
                                    <p>{s.learner}</p>
                                    <p className="text-xs text-muted">{s.email}</p>
                                </td>
                                <td className="p-4 capitalize">{s.plan}</td>
                                <td className="p-4">{formatCurrency(s.amount, s.currency)}</td>
                                <td className="p-4">{s.current_period_end}</td>
                                <td className="p-4">
                                    <StatusPill tone={s.is_active ? 'success' : 'neutral'}>
                                        {s.is_active ? 'Active' : 'Expired'}
                                    </StatusPill>
                                </td>
                            </tr>
                        ))}
                        {subscriptions.length === 0 && (
                            <tr><td colSpan={5} className="p-6 text-center text-sm text-muted">No subscriptions yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </StaffLayout>
    );
}
