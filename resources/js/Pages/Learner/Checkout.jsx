import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { formatCurrency } from '@/lib/format';

export default function Checkout({ course, gateways }) {
    const { data, setData, post, processing, errors } = useForm({
        gateway: gateways[0]?.key ?? 'manual',
        coupon_code: '',
    });

    function submit(e) {
        e.preventDefault();
        post(route('checkout.process', course.slug));
    }

    return (
        <AppLayout title="Checkout">
            <Head title={`Checkout — ${course.title}`} />

            <div className="mx-auto max-w-lg">
                <div className="card p-6">
                    <p className="qualification-label">Professional Certificate in</p>
                    <p className="mt-1 font-display text-lg font-semibold text-text">
                        {course.title.replace('Professional Certificate in ', '')}
                    </p>
                    <p className="mt-1 text-sm text-muted">{course.duration_text}</p>

                    <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                        <span className="text-sm text-muted">Course Fee</span>
                        <span className="text-lg font-bold text-text">{formatCurrency(course.fee, course.currency)}</span>
                    </div>
                </div>

                <form onSubmit={submit} className="card mt-6 space-y-4 p-6">
                    <div>
                        <label className="text-sm font-medium text-text">Payment Method</label>
                        <div className="mt-2 space-y-2">
                            {gateways.map((g) => (
                                <label key={g.key} className="flex items-center gap-2 rounded-md border border-border px-3 py-2.5 text-sm">
                                    <input
                                        type="radio"
                                        name="gateway"
                                        value={g.key}
                                        checked={data.gateway === g.key}
                                        onChange={() => setData('gateway', g.key)}
                                        className="border-border text-primary focus:ring-primary"
                                    />
                                    {g.label}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-text">Coupon Code (optional)</label>
                        <input
                            value={data.coupon_code}
                            onChange={(e) => setData('coupon_code', e.target.value)}
                            className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                        />
                        {errors.coupon_code && <p className="mt-1 text-xs text-danger">{errors.coupon_code}</p>}
                    </div>

                    <p className="text-xs text-muted">
                        By continuing you agree to JGLC&rsquo;s Terms of Service and Refund Policy. All charges settle in
                        Nigerian Naira (NGN).
                    </p>

                    <button type="submit" disabled={processing} className="btn-primary w-full">
                        {processing ? 'Processing…' : 'Confirm and Pay'}
                    </button>
                </form>
            </div>
        </AppLayout>
    );
}
