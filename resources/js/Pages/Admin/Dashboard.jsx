import { Head, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatTile from '@/Components/Shared/StatTile';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';
import { formatCurrency } from '@/lib/format';

const STATUS_TONE = { paid: 'success', pending: 'warning', failed: 'danger', refunded: 'neutral' };

export default function AdminDashboard({ stats, recentOrders }) {
    const { auth } = usePage().props;

    return (
        <StaffLayout title={`Welcome back, ${auth.user.name}`} eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin Dashboard" />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatTile label="Total Learners" value={stats.totalLearners} accent="primary" />
                <StatTile label="Active Courses" value={stats.activeCourses} accent="accent" />
                <StatTile label="Total Enrolments" value={stats.totalEnrolments} accent="success" />
                <StatTile label="Revenue (NGN)" value={formatCurrency(stats.revenue)} accent="primary" />
            </div>

            <div className="card mt-8 p-6">
                <p className="font-display font-semibold text-text">Recent Orders</p>
                <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border text-left text-xs uppercase text-muted">
                                <th className="pb-2 pr-4">Order</th>
                                <th className="pb-2 pr-4">Learner</th>
                                <th className="pb-2 pr-4">Course</th>
                                <th className="pb-2 pr-4">Amount</th>
                                <th className="pb-2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((o) => (
                                <tr key={o.order_number} className="border-b border-border last:border-0">
                                    <td className="py-2 pr-4 font-mono text-xs">{o.order_number}</td>
                                    <td className="py-2 pr-4">{o.learner}</td>
                                    <td className="max-w-xs truncate py-2 pr-4">{o.course}</td>
                                    <td className="py-2 pr-4">{formatCurrency(o.total, o.currency)}</td>
                                    <td className="py-2"><StatusPill tone={STATUS_TONE[o.status] ?? 'neutral'}>{o.status}</StatusPill></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </StaffLayout>
    );
}
