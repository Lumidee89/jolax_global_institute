import { Head, useForm, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import { buildAdminNav } from '@/lib/adminNav';

const LANGUAGES = [
    { code: 'en', label: 'English (US/UK)' },
    { code: 'fr', label: 'French' },
    { code: 'ar', label: 'Arabic (RTL)' },
    { code: 'es', label: 'Spanish' },
];

export default function AdminSettings({ settings }) {
    const { auth, flash } = usePage().props;
    const { data, setData, patch, processing, recentlySuccessful } = useForm({
        enabled_languages: settings.enabled_languages,
        display_currencies: settings.display_currencies,
        settlement_currency: settings.settlement_currency,
        ai_search_enabled: settings.ai_search_enabled,
        ai_recommendations_enabled: settings.ai_recommendations_enabled,
        subscriptions_enabled: settings.subscriptions_enabled,
        subscription_monthly_price: settings.subscription_monthly_price,
        subscription_yearly_price: settings.subscription_yearly_price,
        referral_reward_amount: settings.referral_reward_amount,
    });

    function toggleLanguage(code) {
        setData('enabled_languages', data.enabled_languages.includes(code)
            ? data.enabled_languages.filter((c) => c !== code)
            : [...data.enabled_languages, code]);
    }

    function submit(e) {
        e.preventDefault();
        patch(route('admin.settings.update'));
    }

    return (
        <StaffLayout title="System Architecture &amp; Settings" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Settings" />

            {flash?.success && <div className="mb-4 rounded-md bg-success-light px-4 py-3 text-sm text-success">{flash.success}</div>}

            <form onSubmit={submit} className="grid gap-6 lg:grid-cols-2">
                <div className="card p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">Foundational Core</p>
                    <p className="mt-1 font-display font-semibold text-text">AI-Ready Architecture</p>
                    <div className="mt-4 space-y-3">
                        <label className="flex items-center justify-between rounded-md border border-border px-3 py-2.5">
                            <span className="text-sm text-text">Intelligent Search Overlay</span>
                            <input
                                type="checkbox"
                                checked={data.ai_search_enabled}
                                onChange={(e) => setData('ai_search_enabled', e.target.checked)}
                                className="rounded border-border text-primary focus:ring-primary"
                            />
                        </label>
                        <label className="flex items-center justify-between rounded-md border border-border px-3 py-2.5">
                            <span className="text-sm text-text">Predictive Recommendation Engine</span>
                            <input
                                type="checkbox"
                                checked={data.ai_recommendations_enabled}
                                onChange={(e) => setData('ai_recommendations_enabled', e.target.checked)}
                                className="rounded border-border text-primary focus:ring-primary"
                            />
                        </label>
                    </div>
                    <p className="mt-3 text-xs text-muted">
                        Phase One ships an AI-ready architecture only (PRD §12.1) — these toggles govern the limited,
                        manageable AI capabilities in scope for this build.
                    </p>
                </div>

                <div className="card p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">Localisation</p>
                    <p className="mt-1 font-display font-semibold text-text">Language Toggles</p>
                    <div className="mt-4 space-y-2">
                        {LANGUAGES.map((l) => (
                            <label key={l.code} className="flex items-center justify-between rounded-md border border-border px-3 py-2.5">
                                <span className="text-sm text-text">{l.label}</span>
                                <input
                                    type="checkbox"
                                    checked={data.enabled_languages.includes(l.code)}
                                    onChange={() => toggleLanguage(l.code)}
                                    disabled={l.code === 'en'}
                                    className="rounded border-border text-primary focus:ring-primary"
                                />
                            </label>
                        ))}
                    </div>
                </div>

                <div className="card p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">Monetary Controls</p>
                    <p className="mt-1 font-display font-semibold text-text">Currency Protocol</p>
                    <div className="mt-4 flex items-center justify-between rounded-md border border-border px-3 py-2.5">
                        <span className="text-sm text-text">Settlement Currency</span>
                        <span className="pill bg-primary-light text-primary">USD</span>
                    </div>
                    <p className="mt-3 text-xs text-muted">
                        Every price, charge, and payout on the platform settles in US Dollars — this is fixed, not configurable.
                    </p>
                </div>

                <div className="card p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">Growth</p>
                    <p className="mt-1 font-display font-semibold text-text">Subscriptions</p>
                    <label className="mt-4 flex items-center justify-between rounded-md border border-border px-3 py-2.5">
                        <span className="text-sm text-text">Enable Subscriptions</span>
                        <input
                            type="checkbox"
                            checked={data.subscriptions_enabled}
                            onChange={(e) => setData('subscriptions_enabled', e.target.checked)}
                            className="rounded border-border text-primary focus:ring-primary"
                        />
                    </label>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs uppercase text-muted">Monthly Price (USD)</label>
                            <input
                                type="number" min="0" step="0.01"
                                value={data.subscription_monthly_price}
                                onChange={(e) => setData('subscription_monthly_price', e.target.value)}
                                className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                            />
                        </div>
                        <div>
                            <label className="text-xs uppercase text-muted">Yearly Price (USD)</label>
                            <input
                                type="number" min="0" step="0.01"
                                value={data.subscription_yearly_price}
                                onChange={(e) => setData('subscription_yearly_price', e.target.value)}
                                className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                            />
                        </div>
                    </div>
                    <p className="mt-3 text-xs text-muted">
                        A subscriber gets access to every published course for as long as their subscription is active.
                    </p>
                </div>

                <div className="card p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">Growth</p>
                    <p className="mt-1 font-display font-semibold text-text">Referral Program</p>
                    <div className="mt-4">
                        <label className="text-xs uppercase text-muted">Reward per Referral (USD)</label>
                        <input
                            type="number" min="0" step="0.01"
                            value={data.referral_reward_amount}
                            onChange={(e) => setData('referral_reward_amount', e.target.value)}
                            className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                        />
                    </div>
                    <p className="mt-3 text-xs text-muted">
                        Credited as wallet balance to the referrer the first time the person they referred pays for anything on the platform.
                    </p>
                </div>

                <div className="card p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">Gateways</p>
                    <p className="mt-1 font-display font-semibold text-text">Integrations &amp; API</p>
                    <div className="mt-4 space-y-2 text-sm">
                        <div className="flex items-center justify-between rounded-md border border-border px-3 py-2.5">
                            <span>Manual / Bank Transfer Gateway</span>
                            <span className="pill bg-success-light text-success">Live</span>
                        </div>
                        <div className="flex items-center justify-between rounded-md border border-border px-3 py-2.5">
                            <span>Paystack</span>
                            <span className="pill bg-warning-light text-warning">Awaiting API Key</span>
                        </div>
                    </div>
                    <p className="mt-3 text-xs text-muted">
                        The platform is gateway-independent (PRD §9.1/§16.2) — add real credentials to .env to activate
                        additional providers without redevelopment.
                    </p>
                </div>

                <div className="lg:col-span-2 flex items-center gap-3">
                    <button type="submit" disabled={processing} className="btn-primary">Save Settings</button>
                    {recentlySuccessful && <span className="text-xs text-success">Saved.</span>}
                </div>
            </form>
        </StaffLayout>
    );
}
