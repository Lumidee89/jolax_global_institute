import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function StaffLayout({ children, title, eyebrow, nav = [] }) {
    const { auth } = usePage().props;
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-bg">
            {mobileOpen && <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setMobileOpen(false)} />}

            <aside
                className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 border-r border-border bg-primary text-white transition-transform lg:static lg:translate-x-0 ${
                    mobileOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex h-full flex-col p-6">
                    <Link
                        href={route('home')}
                        className="flex justify-center items-center w-full"
                    >
                        <img
                            src="/images/logo.png"
                            alt="Jolax Global Leadership Centre Logo"
                            className="h-20 w-auto brightness-0 invert"
                        />
                    </Link>
                    <p className="mt-1 text-xs uppercase tracking-wide text-white/60">{eyebrow ?? 'Staff Console'}</p>

                    <nav className="mt-8 flex flex-1 flex-col gap-1">
                        {nav.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`rounded-md px-3 py-2 text-sm font-medium ${
                                    route().current(item.match)
                                        ? 'bg-white/15 text-white'
                                        : 'text-white/75 hover:bg-white/10'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="mt-4 border-t border-white/10 pt-4">
                        <p className="text-sm font-semibold text-white">{auth.user?.name}</p>
                        <p className="text-xs text-white/60">{auth.roles?.[0]}</p>
                        <Link href={route('logout')} method="post" as="button" className="mt-3 text-left text-sm text-white/70 hover:text-white">
                            Sign Out
                        </Link>
                    </div>
                </div>
            </aside>

            <div className="flex min-h-screen flex-1 flex-col">
                <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <button className="rounded-md border border-border p-2 lg:hidden" onClick={() => setMobileOpen(true)}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        {title && <h1 className="font-display text-xl font-bold text-text">{title}</h1>}
                    </div>
                    <Link href={route(auth.home_route ?? 'dashboard')} className="text-sm font-medium text-primary hover:underline">
                        View as Learner
                    </Link>
                </header>

                <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
            </div>
        </div>
    );
}
