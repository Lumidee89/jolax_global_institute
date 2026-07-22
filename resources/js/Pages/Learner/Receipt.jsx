import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { formatCurrency, formatDate } from '@/lib/format';

export default function Receipt({ order }) {
    return (
        <AppLayout title="Payment Confirmed">
            <Head title="Receipt" />

            <div className="mx-auto max-w-lg">
                <div className="card p-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-light text-success">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 6 9 17l-5-5" />
                        </svg>
                    </div>
                    <h1 className="mt-4 font-display text-xl font-bold text-text">You&rsquo;re Enrolled</h1>
                    <p className="mt-1 text-sm text-muted">{order.course.title}</p>

                    <dl className="mt-6 space-y-2 border-t border-border pt-4 text-left text-sm">
                        <div className="flex justify-between"><dt className="text-muted">Order Number</dt><dd className="font-mono text-text">{order.order_number}</dd></div>
                        <div className="flex justify-between"><dt className="text-muted">Amount Paid</dt><dd className="font-semibold text-text">{formatCurrency(order.total, order.currency)}</dd></div>
                        <div className="flex justify-between"><dt className="text-muted">Date</dt><dd className="text-text">{formatDate(order.paid_at)}</dd></div>
                        <div className="flex justify-between"><dt className="text-muted">Status</dt><dd className="font-semibold capitalize text-success">{order.status}</dd></div>
                    </dl>

                    <Link href={route('learning.index')} className="btn-primary mt-6 w-full">Start Learning</Link>
                </div>
            </div>
        </AppLayout>
    );
}
