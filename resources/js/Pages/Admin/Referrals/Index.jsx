import { Head, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatTile from '@/Components/Shared/StatTile';
import { buildAdminNav } from '@/lib/adminNav';
import { formatCurrency } from '@/lib/format';

export default function AdminReferralsIndex({ rewards, totals }) {
    const { auth } = usePage().props;

    return (
        <StaffLayout title="Referral Program" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Referrals" />

            <div className="grid gap-4 sm:grid-cols-2">
                <StatTile label="Rewards Credited" value={totals.count} accent="accent" />
                <StatTile label="Total Paid Out (USD)" value={formatCurrency(totals.paidOut)} accent="primary" />
            </div>

            <div className="card mt-6 overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Referrer</th>
                            <th className="p-4">Referred Learner</th>
                            <th className="p-4">Amount</th>
                            <th className="p-4">Reason</th>
                            <th className="p-4">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rewards.map((r, i) => (
                            <tr key={i} className="border-b border-border last:border-0">
                                <td className="p-4">
                                    <p>{r.referrer}</p>
                                    <p className="text-xs text-muted">{r.referrer_email}</p>
                                </td>
                                <td className="p-4">{r.referred}</td>
                                <td className="p-4">{formatCurrency(r.amount, r.currency)}</td>
                                <td className="p-4 text-muted">{r.note}</td>
                                <td className="p-4">{r.created_at}</td>
                            </tr>
                        ))}
                        {rewards.length === 0 && (
                            <tr><td colSpan={5} className="p-6 text-center text-sm text-muted">No referral rewards credited yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </StaffLayout>
    );
}
