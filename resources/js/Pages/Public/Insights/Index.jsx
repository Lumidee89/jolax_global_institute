import { Head, Link, router } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatDate } from '@/lib/format';

export default function InsightsIndex({ posts, categories, currentCategory }) {
    function filterCategory(category) {
        router.get(route('insights.index'), category ? { category } : {}, { preserveState: true });
    }

    return (
        <PublicLayout>
            <Head title="Insights" />

            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <p className="qualification-label">Leadership Insights</p>
                <h1 className="mt-2 font-display text-3xl font-bold text-text">Insights</h1>
                <p className="mt-2 max-w-2xl text-sm text-muted">Articles and perspectives from JGLC faculty on leadership, governance, and institutional excellence.</p>

                {categories.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                        <button onClick={() => filterCategory('')} className={`pill border ${!currentCategory ? 'border-primary bg-primary-light text-primary' : 'border-border text-muted'}`}>
                            All
                        </button>
                        {categories.map((c) => (
                            <button key={c} onClick={() => filterCategory(c)} className={`pill border ${currentCategory === c ? 'border-primary bg-primary-light text-primary' : 'border-border text-muted'}`}>
                                {c}
                            </button>
                        ))}
                    </div>
                )}

                {posts.data.length === 0 ? (
                    <p className="mt-10 text-sm text-muted">No articles published yet — check back shortly.</p>
                ) : (
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {posts.data.map((p) => (
                            <Link key={p.slug} href={route('insights.show', p.slug)} className="card flex flex-col p-5 hover:border-primary">
                                {p.category && <span className="qualification-label">{p.category}</span>}
                                <p className="mt-2 font-display font-semibold text-text">{p.title}</p>
                                <p className="mt-2 line-clamp-3 text-sm text-muted">{p.excerpt}</p>
                                <p className="mt-3 text-xs text-muted">{p.author} &bull; {formatDate(p.published_at)}</p>
                            </Link>
                        ))}
                    </div>
                )}

                {posts.links.length > 3 && (
                    <div className="mt-8 flex flex-wrap gap-2">
                        {posts.links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.url ?? '#'}
                                preserveState
                                className={`rounded-md border border-border px-3 py-1.5 text-sm ${link.active ? 'bg-primary text-white' : 'text-text/80 hover:bg-bg'} ${!link.url ? 'pointer-events-none opacity-40' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
