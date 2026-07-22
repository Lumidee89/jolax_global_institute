import { Head, router, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';
import { formatCurrency } from '@/lib/format';

const TONE = { paid: 'success', pending: 'warning', failed: 'danger', refunded: 'neutral' };
const SHIP_TONE = { not_applicable: 'neutral', pending: 'warning', shipped: 'accent', delivered: 'success' };

export default function AdminProductOrders({ orders }) {
    const { auth } = usePage().props;

    function updateShipping(order, status) {
        router.patch(route('admin.product-orders.shipping', order.id), { shipping_status: status }, { preserveScroll: true });
    }

    return (
        <StaffLayout title="Bookstore Orders" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Bookstore Orders" />

            <div className="card overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Order</th>
                            <th className="p-4">Buyer</th>
                            <th className="p-4">Product</th>
                            <th className="p-4">Total</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Shipping</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((o) => (
                            <tr key={o.id} className="border-b border-border last:border-0">
                                <td className="p-4 font-mono text-xs">{o.order_number}</td>
                                <td className="p-4">{o.buyer}</td>
                                <td className="p-4">{o.product}</td>
                                <td className="p-4">{formatCurrency(o.total, o.currency)}</td>
                                <td className="p-4"><StatusPill tone={TONE[o.status] ?? 'neutral'}>{o.status}</StatusPill></td>
                                <td className="p-4">
                                    {o.type === 'physical' ? (
                                        <select
                                            value={o.shipping_status}
                                            onChange={(e) => updateShipping(o, e.target.value)}
                                            className="rounded-md border-border text-xs focus:border-primary focus:ring-primary"
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="delivered">Delivered</option>
                                        </select>
                                    ) : (
                                        <StatusPill tone={SHIP_TONE[o.shipping_status]}>digital</StatusPill>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {orders.length === 0 && (
                            <tr><td colSpan={6} className="p-6 text-center text-sm text-muted">No orders yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </StaffLayout>
    );
}
