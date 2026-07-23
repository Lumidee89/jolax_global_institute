import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

const NAV = [
    { label: 'Overview', href: () => route('dashboard'), match: 'dashboard' },
    { label: 'My Learning', href: () => route('learning.index'), match: 'learning.*' },
    { label: 'Certificates', href: () => route('certificates.index'), match: 'certificates.*' },
    { label: 'Subscription', href: () => route('subscription.show'), match: 'subscription.*' },
    { label: 'Referrals', href: () => route('referrals.index'), match: 'referrals.*' },
    { label: 'My Bookings', href: () => route('bookings.index'), match: 'bookings.*' },
    { label: 'My Purchases', href: () => route('bookstore.orders.index'), match: 'bookstore.orders.*' },
    { label: 'Settings', href: () => route('profile.edit'), match: 'profile.*' },
];

function Sidebar({ mobileOpen, onClose }) {
    const { url } = usePage();

    return (
        <>
            {mobileOpen && (
                <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={onClose} />
            )}
            <aside
                className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 border-r border-border bg-surface transition-transform lg:static lg:translate-x-0 ${
                    mobileOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex h-full flex-col p-6">
                    <Link href={route('home')} className="font-display text-xl font-bold text-primary">
                        Jolax Global
                    </Link>

                    <p className="mt-8 text-xs font-semibold uppercase tracking-wide text-muted">Dashboard</p>
                    <nav className="mt-3 flex flex-1 flex-col gap-1">
                        {NAV.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href()}
                                className={`rounded-md px-3 py-2 text-sm font-medium ${
                                    route().current(item.match)
                                        ? 'bg-primary-light text-primary'
                                        : 'text-text/80 hover:bg-bg'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <Link href={route('logout')} method="post" as="button" className="mt-4 text-left text-sm text-muted hover:text-danger">
                        Sign Out
                    </Link>
                </div>
            </aside>
        </>
    );
}

export default function AppLayout({ children, title }) {
    const { auth } = usePage().props;
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-bg">
            <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

            <div className="flex min-h-screen flex-1 flex-col lg:pl-0">
                <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <button className="rounded-md border border-border p-2 lg:hidden" onClick={() => setMobileOpen(true)}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        {title && <h1 className="font-display text-xl font-bold text-text">{title}</h1>}
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="hidden text-sm text-muted sm:inline">{auth.user?.name}</span>
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                            {auth.user?.name?.charAt(0) ?? 'U'}
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
            </div>
        </div>
    );
}
