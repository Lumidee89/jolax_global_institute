import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatTile from '@/Components/Shared/StatTile';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';
import { formatCurrency } from '@/lib/format';

const ORDER_TONE = { paid: 'success', pending: 'warning', failed: 'danger', refunded: 'neutral' };
const ENROLLMENT_TONE = { active: 'accent', completed: 'success', expired: 'danger', suspended: 'neutral' };

export default function AdminEnrollmentsIndex({ orders, enrollments, totals }) {
    const { auth } = usePage().props;
    const [tab, setTab] = useState('orders');

    return (
        <StaffLayout title="Enrolments &amp; Payments" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Enrolments" />

            <div className="grid gap-4 sm:grid-cols-3">
                <StatTile label="Total Revenue (NGN)" value={formatCurrency(totals.revenue)} accent="primary" />
                <StatTile label="Paid Orders" value={totals.paidOrders} accent="success" />
                <StatTile label="Refunded Orders" value={totals.refundedOrders} accent="danger" />
            </div>

            <div className="mt-6 border-b border-border">
                <nav className="flex gap-6">
                    {[['orders', 'Payment Transactions'], ['enrollments', 'Enrolments']].map(([key, label]) => (
                        <button
                            key={key}
                            onClick={() => setTab(key)}
                            className={`border-b-2 pb-3 text-sm font-semibold ${
                                tab === key ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </nav>
            </div>

            {tab === 'orders' ? (
                <div className="card mt-6 overflow-x-auto p-0">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border text-left text-xs uppercase text-muted">
                                <th className="p-4">Order</th>
                                <th className="p-4">Learner</th>
                                <th className="p-4">Course</th>
                                <th className="p-4">Amount</th>
                                <th className="p-4">Gateway</th>
                                <th className="p-4">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((o) => (
                                <tr key={o.order_number} className="border-b border-border last:border-0">
                                    <td className="p-4 font-mono text-xs">{o.order_number}</td>
                                    <td className="p-4">{o.learner}</td>
                                    <td className="max-w-xs truncate p-4">{o.course}</td>
                                    <td className="p-4">{formatCurrency(o.total, o.currency)}</td>
                                    <td className="p-4 capitalize">{o.gateway}</td>
                                    <td className="p-4"><StatusPill tone={ORDER_TONE[o.status] ?? 'neutral'}>{o.status}</StatusPill></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="card mt-6 overflow-x-auto p-0">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border text-left text-xs uppercase text-muted">
                                <th className="p-4">Learner</th>
                                <th className="p-4">Course</th>
                                <th className="p-4">Source</th>
                                <th className="p-4">Progress</th>
                                <th className="p-4">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {enrollments.map((e, i) => (
                                <tr key={i} className="border-b border-border last:border-0">
                                    <td className="p-4">{e.learner}</td>
                                    <td className="max-w-xs truncate p-4">{e.course}</td>
                                    <td className="p-4 capitalize">{e.source}</td>
                                    <td className="p-4">{Math.round(e.progress_percent)}%</td>
                                    <td className="p-4"><StatusPill tone={ENROLLMENT_TONE[e.status] ?? 'neutral'}>{e.status}</StatusPill></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </StaffLayout>
    );
}
