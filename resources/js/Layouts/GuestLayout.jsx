import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen">
            <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-primary via-primary to-primary-dark p-12 text-white lg:flex">
                <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                        backgroundImage:
                            'radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 60% 70%, white 1px, transparent 1px)',
                        backgroundSize: '28px 28px',
                    }}
                />

                <Link href="/" className="relative flex items-center gap-3">
                    <img src="/images/logo.png" alt="Jolax Global Leadership Centre Logo" className="h-10 w-auto" />
                    <span className="font-display text-lg font-bold leading-tight">
                        Jolax Global Leadership
                        <span className="block font-sans text-sm font-semibold text-white/70">Centre</span>
                    </span>
                </Link>

                <div className="relative">
                    <span className="font-display text-5xl font-bold text-white/15">JGLC</span>
                    <p className="mt-6 font-display text-2xl font-semibold leading-snug">
                        &ldquo;Leadership is not a title; it is the engine of institutional stability.&rdquo;
                    </p>
                    <p className="mt-6 text-sm font-semibold text-white/90">Yemi Adebanjo</p>
                    <p className="text-xs text-white/60">Founder &amp; Executive Chairman, JGLC</p>
                </div>

                <p className="relative text-xs text-white/50">
                    &copy; {new Date().getFullYear()} Jolax Global Leadership Centre. All rights reserved.
                </p>
            </div>

            <div className="flex w-full flex-col items-center justify-center bg-bg px-4 py-12 lg:w-1/2">
                <Link href="/" className="mb-8 flex items-center gap-2 lg:hidden">
                    <img src="/images/logo.png" alt="Jolax Global Leadership Centre Logo" className="h-9 w-auto" />
                    <span className="font-display text-lg font-bold text-primary">Jolax Global Leadership Centre</span>
                </Link>

                <div className="card w-full max-w-md p-8">{children}</div>
            </div>
        </div>
    );
}
