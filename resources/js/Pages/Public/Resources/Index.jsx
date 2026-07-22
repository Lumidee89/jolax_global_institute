import { Head, Link, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import StatusPill from '@/Components/Shared/StatusPill';

const TYPE_LABELS = {
    white_paper: 'White Paper',
    case_study: 'Case Study',
    template: 'Template',
    toolkit: 'Toolkit',
    research_publication: 'Research Publication',
    reading: 'Reading',
};

export default function ResourcesIndex({ resources }) {
    const { auth } = usePage().props;

    return (
        <PublicLayout>
            <Head title="Digital Library" />

            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <p className="qualification-label">Knowledge Repository</p>
                <h1 className="mt-2 font-display text-3xl font-bold text-text">Digital Library</h1>
                <p className="mt-2 max-w-2xl text-sm text-muted">
                    Leadership frameworks, white papers, and templates from JGLC faculty. Some resources are open to
                    everyone; others unlock once you create a free account.
                </p>

                {resources.length === 0 ? (
                    <p className="mt-10 text-sm text-muted">The library is being catalogued — check back shortly.</p>
                ) : (
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {resources.map((r) => (
                            <div key={r.id} className="card flex flex-col p-5">
                                <span className="pill bg-primary-light text-primary">{TYPE_LABELS[r.type]}</span>
                                <p className="mt-3 font-display font-semibold text-text">{r.title}</p>
                                <p className="mt-2 line-clamp-3 text-sm text-muted">{r.description}</p>

                                <div className="mt-auto pt-4">
                                    {r.accessible ? (
                                        <a href={route('resources.download', r.id)} className="btn-primary w-full">Download</a>
                                    ) : (
                                        <Link href={auth.user ? '#' : route('login')} className="btn-secondary w-full">
                                            {auth.user ? <StatusPill tone="warning">Premium Access</StatusPill> : 'Sign In to Access'}
                                        </Link>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
