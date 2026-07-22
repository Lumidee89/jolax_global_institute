import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 py-12">
            <Link href="/" className="font-display text-2xl font-bold text-primary">
                Jolax Global <span className="font-sans font-semibold">Leadership Centre</span>
            </Link>

            <div className="card mt-6 w-full max-w-md p-6">{children}</div>
        </div>
    );
}
