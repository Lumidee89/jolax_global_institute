import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

const NAV_LINKS = [
    { label: 'About', href: () => route('about') },
    { label: 'Courses', href: () => route('courses.index') },
    { label: 'Faculty', href: () => route('faculty.index') },
    { label: 'Mentorship', href: () => route('appointments.index', 'mentorship') },
    { label: 'Corporate', href: () => route('enquiries.create', 'corporate_learning') },
    { label: 'Consulting', href: () => route('appointments.index', 'consulting') },
    { label: 'Resources', href: () => route('resources.index') },
];

function Navbar() {
    const { auth } = usePage().props;
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                <Link
                    href={route('home')}
                    className="flex items-center gap-3 shrink-0"
                >
                    <img
                        src="/images/logo.png"
                        alt="Jolax Global Leadership Centre Logo"
                        className="h-20 w-20"
                    />

                    <div className="font-display text-primary">
                        <h1 className="text-4xl font-black tracking-[0.22em] leading-none">
                            Jolax
                        </h1>

                        <div className="mt-1 text-left text-[11px] font-semibold uppercase tracking-[0.08em] text-primary/80 leading-tight">
                            <div>Global Leadership</div>
                            <div>Centre</div>
                        </div>
                    </div>
                </Link>

                <nav className="hidden items-center gap-6 lg:flex">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href()}
                            className="text-sm font-medium text-text/80 hover:text-primary"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden lg:flex items-center gap-4 shrink-0">
                    {auth.user ? (
                        <Link
                            href={route(auth.home_route ?? 'dashboard')}
                            className="btn-primary whitespace-nowrap"
                        >
                            Go to Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link
                                href={route('login')}
                                className="whitespace-nowrap text-sm font-medium text-text/80 hover:text-primary"
                            >
                                Sign in
                            </Link>

                            <Link
                                href={route('register')}
                                className="btn-primary whitespace-nowrap"
                            >
                                Create Account
                            </Link>
                        </>
                    )}
                </div>

                <button
                    className="rounded-md border border-border p-2 lg:hidden"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Toggle menu"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            {open && (
                <div className="border-t border-border px-4 py-4 lg:hidden">
                    <nav className="flex flex-col gap-3">
                        {NAV_LINKS.map((link) => (
                            <Link key={link.label} href={link.href()} className="text-sm font-medium text-text/80">
                                {link.label}
                            </Link>
                        ))}
                        <Link href={route('verify.form')} className="text-sm font-medium text-accent">
                            Verify Certificate
                        </Link>
                        <div className="mt-2 flex gap-3">
                            {auth.user ? (
                                <Link href={route(auth.home_route ?? 'dashboard')} className="btn-primary flex-1">
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                        <Link href={route('login')} className="btn-secondary flex-1">
                                            Sign in
                                        </Link>
                                        <Link href={route('register')} className="btn-primary flex-1">
                                            Create Account
                                        </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}

const SOCIALS = [
    { label: 'LinkedIn', path: 'M4.98 3.5a2.5 2.5 0 11-.02 5.001A2.5 2.5 0 014.98 3.5zM3 9h4v12H3V9zm7 0h3.8v1.64h.05c.53-.98 1.83-2.02 3.77-2.02 4.03 0 4.78 2.53 4.78 5.83V21h-4v-5.93c0-1.42-.03-3.24-2-3.24-2 0-2.31 1.5-2.31 3.14V21h-4V9z' },
    { label: 'X', path: 'M18.9 3H21l-6.55 7.49L22.2 21h-6.4l-5-6.55L4.9 21H2.8l7.03-8.03L1.8 3h6.55l4.53 6.02L18.9 3zm-1.12 16.17h1.17L7.28 4.75H6.02l11.76 14.42z' },
    { label: 'Email', path: 'M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm1.2 2L12 12.2 19.8 7H4.2zM20 8.3l-7.6 5.4a1 1 0 01-1.16 0L4 8.3V18h16V8.3z' },
];

const FOOTER_COLUMNS = [
    {
        heading: 'Academic Excellence',
        links: [
            { label: 'Course Catalogue', href: () => route('courses.index') },
            { label: 'Executive MBA', href: null },
            { label: 'Ph.D. Pathways', href: null },
            { label: 'Faculty Directory', href: () => route('faculty.index') },
            { label: 'Research Journal', href: () => route('insights.index') },
        ],
    },
    {
        heading: 'Support & Legal',
        links: [
            { label: 'Verification Services', href: () => route('verify.form') },
            { label: 'Privacy Policy', href: null },
            { label: 'Terms of Service', href: null },
            { label: 'Accreditation Info', href: () => route('about') },
            { label: 'Cookie Settings', href: null },
        ],
    },
    {
        heading: 'Global Offices',
        links: [
            { label: 'London Executive Hub', href: null },
            { label: 'Lagos Institutional HQ', href: null },
            { label: 'Dubai Innovation Centre', href: null },
            { label: 'New York Policy Lab', href: null },
            { label: 'Contact Global Support', href: () => route('contact') },
        ],
    },
];

function Footer() {
    const { app } = usePage().props;

    return (
        <footer className="border-t border-border bg-surface">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
                <div>
                    <Link href={route('home')} className="flex items-center gap-2">
                        <img src="/images/logo.png" alt="JGLC Logo" className="h-8 w-auto" />
                        <span className="font-display text-base font-bold text-primary">JGLC</span>
                    </Link>
                    <p className="mt-3 max-w-xs text-sm text-muted">{app.tagline}</p>
                    <div className="mt-5 flex gap-3">
                        {SOCIALS.map((s) => (
                            <span
                                key={s.label}
                                aria-label={s.label}
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-light text-primary"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d={s.path} />
                                </svg>
                            </span>
                        ))}
                    </div>
                </div>

                {FOOTER_COLUMNS.map((column) => (
                    <div key={column.heading}>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{column.heading}</p>
                        <ul className="mt-3 space-y-2 text-sm">
                            {column.links.map((link) =>
                                link.href ? (
                                    <li key={link.label}>
                                        <Link href={link.href()} className="whitespace-nowrap text-text/80 hover:text-primary">
                                            {link.label}
                                        </Link>
                                    </li>
                                ) : (
                                    <li key={link.label} className="whitespace-nowrap text-muted/70">
                                        {link.label}
                                    </li>
                                )
                            )}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="border-t border-border px-4 py-5 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-muted sm:flex-row">
                    <p>&copy; {new Date().getFullYear()} Jolax Global Leadership Centre. All rights reserved. Professional accreditation and global excellence.</p>
                    <div className="flex items-center gap-5">
                        <Link href={route('verify.form')} className="flex items-center gap-1.5 hover:text-primary">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" />
                                <path d="M9 12l2 2 4-4" />
                            </svg>
                            Certificate Verification
                        </Link>
                        <span className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-success" />
                            Systems Operational
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default function PublicLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col bg-bg">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}
