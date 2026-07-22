import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { formatCurrency } from '@/lib/format';

export default function BookstoreCheckout({ product, gateways }) {
    const total = Number(product.price) + (product.type === 'physical' ? Number(product.shipping_cost ?? 0) : 0);
    const { data, setData, post, processing, errors } = useForm({
        gateway: gateways[0]?.key ?? 'manual',
        shipping_address: '',
    });

    function submit(e) {
        e.preventDefault();
        post(route('bookstore.process', product.slug));
    }

    return (
        <AppLayout title="Checkout">
            <Head title={`Checkout — ${product.title}`} />

            <div className="mx-auto max-w-lg">
                <div className="card p-6">
                    <p className="font-display text-lg font-semibold text-text">{product.title}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                        <span className="text-sm text-muted">Total</span>
                        <span className="text-lg font-bold text-text">{formatCurrency(total, product.currency)}</span>
                    </div>
                </div>

                <form onSubmit={submit} className="card mt-6 space-y-4 p-6">
                    {product.type === 'physical' && (
                        <div>
                            <label className="text-sm font-medium text-text">Shipping Address</label>
                            <textarea rows={3} value={data.shipping_address} onChange={(e) => setData('shipping_address', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                            {errors.shipping_address && <p className="mt-1 text-xs text-danger">{errors.shipping_address}</p>}
                        </div>
                    )}
                    <div>
                        <label className="text-sm font-medium text-text">Payment Method</label>
                        <div className="mt-2 space-y-2">
                            {gateways.map((g) => (
                                <label key={g.key} className="flex items-center gap-2 rounded-md border border-border px-3 py-2.5 text-sm">
                                    <input type="radio" name="gateway" value={g.key} checked={data.gateway === g.key} onChange={() => setData('gateway', g.key)} className="border-border text-primary focus:ring-primary" />
                                    {g.label}
                                </label>
                            ))}
                        </div>
                    </div>
                    <button type="submit" disabled={processing} className="btn-primary w-full">
                        {processing ? 'Processing…' : 'Confirm and Pay'}
                    </button>
                </form>
            </div>
        </AppLayout>
    );
}
