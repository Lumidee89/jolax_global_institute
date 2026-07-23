import { Head } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { formatCurrency } from '@/lib/format';

export default function LearnerReferrals({ referralCode, walletBalance, referredCount, rewards }) {
    const [copied, setCopied] = useState(false);
    const link = typeof window !== 'undefined' ? `${window.location.origin}/register?ref=${referralCode}` : '';

    function copy() {
        navigator.clipboard.writeText(link);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    return (
        <AppLayout title="Referrals">
            <Head title="Referrals" />

            <div className="grid gap-6 sm:grid-cols-3">
                <div className="card p-6">
                    <p className="text-xs uppercase text-muted">Wallet Balance</p>
                    <p className="mt-2 font-display text-3xl font-bold text-primary">{formatCurrency(walletBalance, 'USD')}</p>
                    <p className="mt-1 text-xs text-muted">Automatically applied as a discount at checkout.</p>
                </div>
                <div className="card p-6">
                    <p className="text-xs uppercase text-muted">People Referred</p>
                    <p className="mt-2 font-display text-3xl font-bold text-text">{referredCount}</p>
                </div>
                <div className="card p-6">
                    <p className="text-xs uppercase text-muted">Rewards Earned</p>
                    <p className="mt-2 font-display text-3xl font-bold text-success">{rewards.length}</p>
                </div>
            </div>

            <div className="card mt-6 p-6">
                <p className="font-display font-semibold text-text">Your Referral Link</p>
                <p className="mt-1 text-sm text-muted">
                    Share this link — when someone you refer makes their first payment on JGLC, you get credited automatically.
                </p>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <input
                        readOnly
                        value={link}
                        onFocus={(e) => e.target.select()}
                        className="w-full rounded-md border-border bg-bg text-sm text-muted focus:border-primary focus:ring-primary"
                    />
                    <button onClick={copy} className="btn-primary shrink-0 sm:w-32">
                        {copied ? 'Copied!' : 'Copy Link'}
                    </button>
                </div>
                <p className="mt-3 text-xs text-muted">
                    Referral code: <span className="font-mono font-semibold text-text">{referralCode}</span>
                </p>
            </div>

            <div className="card mt-6 overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Referred Learner</th>
                            <th className="p-4">Reward</th>
                            <th className="p-4">Reason</th>
                            <th className="p-4">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rewards.map((r, i) => (
                            <tr key={i} className="border-b border-border last:border-0">
                                <td className="p-4">{r.referred_name}</td>
                                <td className="p-4 font-semibold text-success">+{formatCurrency(r.amount, r.currency)}</td>
                                <td className="p-4 text-muted">{r.note}</td>
                                <td className="p-4">{r.created_at}</td>
                            </tr>
                        ))}
                        {rewards.length === 0 && (
                            <tr><td colSpan={4} className="p-6 text-center text-sm text-muted">No referral rewards yet — share your link to get started.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}
