import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

export default function FacultyIndex({ faculty }) {
    return (
        <PublicLayout>
            <Head title="Our Distinguished Faculty" />

            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <p className="qualification-label">Academic Leadership</p>
                <h1 className="mt-2 font-display text-3xl font-bold text-text">Our Distinguished Faculty</h1>
                <p className="mt-2 max-w-2xl text-sm text-muted">
                    Guided by global practitioners, the JGLC faculty represents the pinnacle of expertise in ethical
                    governance, strategic foresight, and institutional excellence.
                </p>

                {faculty.length === 0 ? (
                    <p className="mt-10 text-sm text-muted">Faculty profiles are being finalised — check back shortly.</p>
                ) : (
                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {faculty.map((f) => (
                            <div key={f.id} className="card p-6">
                                <div className="aspect-square rounded-xl bg-gradient-to-br from-primary to-primary-dark" />
                                <p className="mt-4 font-display font-semibold text-text">{f.name}</p>
                                <p className="text-sm text-primary">{f.headline}</p>
                                {f.expertise.length > 0 && (
                                    <div className="mt-2 flex flex-wrap gap-1.5">
                                        {f.expertise.map((tag, i) => (
                                            <span key={i} className="pill bg-primary-light text-primary">{tag}</span>
                                        ))}
                                    </div>
                                )}
                                <p className="mt-2 text-xs text-muted">{f.courses_count} published course{f.courses_count === 1 ? '' : 's'}</p>
                                <Link href={route('faculty.show', f.id)} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                                    View Profile &rarr;
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
