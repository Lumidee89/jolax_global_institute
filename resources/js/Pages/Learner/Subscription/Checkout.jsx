import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatCurrency, formatDate } from '@/lib/format';

function PlanCard({ plan, price, period, selected, onSelect, badge }) {
    return (
        <button
            type="button"
            onClick={onSelect}
            className={`card w-full p-6 text-left transition-shadow ${selected ? 'border-primary shadow-md' : 'hover:shadow-md'}`}
        >
            <div className="flex items-center justify-between">
                <p className="font-display text-lg font-bold text-text">{plan}</p>
                {badge && <span className="pill bg-accent-light text-accent">{badge}</span>}
            </div>
            <p className="mt-3">
                <span className="font-display text-3xl font-bold text-primary">{formatCurrency(price, 'USD')}</span>
                <span className="text-sm text-muted"> / {period}</span>
            </p>
        </button>
    );
}

export default function SubscriptionCheckout({ monthlyPrice, yearlyPrice, subscriptionsEnabled, walletBalance, gateways, activeSubscription }) {
    const { auth } = usePage().props;
    const [plan, setPlan] = useState('monthly');
    const { data, setData, post, processing } = useForm({
        plan: 'monthly',
        gateway: gateways[0]?.key ?? 'manual',
        use_wallet: false,
    });

    function choosePlan(p) {
        setPlan(p);
        setData('plan', p);
    }

    function submit(e) {
        e.preventDefault();
        post(route('subscription.process'));
    }

    function cancel() {
        if (confirm('Cancel auto-renewal? You\'ll keep access until the current period ends.')) {
            router.post(route('subscription.cancel'));
        }
    }

    const price = plan === 'monthly' ? monthlyPrice : yearlyPrice;
    const walletApplied = data.use_wallet ? Math.min(walletBalance, price) : 0;

    const content = (
        <div className="mx-auto max-w-3xl">
            <div className="text-center">
                <p className="qualification-label">All-Access</p>
                <h1 className="mt-2 font-display text-3xl font-bold text-text">Subscribe to JGLC</h1>
                <p className="mt-2 text-sm text-muted">
                    One subscription unlocks every published Professional Certificate course on the platform.
                </p>
            </div>

            {!subscriptionsEnabled ? (
                <p className="mt-8 text-center text-sm text-muted">Subscriptions are not currently available.</p>
            ) : (
                <>
                    {activeSubscription && (
                        <div className="mt-8 card flex items-center justify-between p-5">
                            <div>
                                <p className="text-sm font-semibold text-text">
                                    Active — {activeSubscription.plan} plan
                                </p>
                                <p className="text-xs text-muted">
                                    Renews or expires {formatDate(activeSubscription.current_period_end)}
                                </p>
                            </div>
                            <button onClick={cancel} className="text-xs font-semibold text-danger hover:underline">
                                Cancel Auto-Renewal
                            </button>
                        </div>
                    )}

                    {!auth.user ? (
                        <div className="mt-8 card p-8 text-center">
                            <p className="text-sm text-muted">Sign in or create an account to subscribe.</p>
                            <div className="mt-4 flex justify-center gap-3">
                                <Link href={route('login')} className="btn-secondary">Sign in</Link>
                                <Link href={route('register')} className="btn-primary">Create Account</Link>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="mt-8 grid gap-4 sm:grid-cols-2">
                                <PlanCard
                                    plan="Monthly"
                                    price={monthlyPrice}
                                    period="month"
                                    selected={plan === 'monthly'}
                                    onSelect={() => choosePlan('monthly')}
                                />
                                <PlanCard
                                    plan="Yearly"
                                    price={yearlyPrice}
                                    period="year"
                                    selected={plan === 'yearly'}
                                    onSelect={() => choosePlan('yearly')}
                                    badge="Best Value"
                                />
                            </div>

                            <form onSubmit={submit} className="card mt-6 space-y-4 p-6">
                                {walletBalance > 0 && (
                                    <label className="flex items-center justify-between rounded-md border border-border px-3 py-2.5 text-sm">
                                        <span className="text-text">
                                            Use wallet balance ({formatCurrency(walletBalance, 'USD')} available)
                                        </span>
                                        <input
                                            type="checkbox"
                                            checked={data.use_wallet}
                                            onChange={(e) => setData('use_wallet', e.target.checked)}
                                            className="rounded border-border text-primary focus:ring-primary"
                                        />
                                    </label>
                                )}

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

                                <div className="flex items-center justify-between border-t border-border pt-4 text-sm font-semibold">
                                    <span className="text-text">Due Now</span>
                                    <span className="text-text">{formatCurrency(Math.max(0, price - walletApplied), 'USD')}</span>
                                </div>

                                <button type="submit" disabled={processing} className="btn-primary w-full">
                                    {processing ? 'Processing…' : `Subscribe ${plan === 'monthly' ? 'Monthly' : 'Yearly'}`}
                                </button>
                            </form>
                        </>
                    )}
                </>
            )}
        </div>
    );

    return auth.user ? (
        <AppLayout title="Subscription">
            <Head title="Subscription" />
            {content}
        </AppLayout>
    ) : (
        <PublicLayout>
            <Head title="Subscribe" />
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">{content}</div>
        </PublicLayout>
    );
}
