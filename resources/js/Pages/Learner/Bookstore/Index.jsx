import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { formatCurrency } from '@/lib/format';

const TONE = { paid: 'success', pending: 'warning', failed: 'danger', refunded: 'neutral' };

export default function BookstoreOrdersIndex({ orders }) {
    return (
        <AppLayout title="My Purchases">
            <Head title="My Purchases" />

            {orders.length === 0 ? (
                <div className="card p-10 text-center">
                    <p className="text-sm text-muted">You haven&rsquo;t purchased anything yet.</p>
                    <Link href={route('bookstore.index')} className="btn-primary mt-4 inline-block">Browse Bookstore</Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((o) => (
                        <div key={o.id} className="card flex items-center justify-between gap-4 p-5">
                            <div>
                                <p className="font-medium text-text">{o.product.title}</p>
                                <p className="text-xs text-muted">{o.order_number} &bull; {formatCurrency(o.total, o.currency)}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <StatusPill tone={TONE[o.status] ?? 'neutral'}>{o.status}</StatusPill>
                                {o.can_download && (
                                    <a href={route('bookstore.orders.download', o.id)} className="btn-secondary">Download</a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </AppLayout>
    );
}
