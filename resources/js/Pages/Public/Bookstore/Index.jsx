import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatCurrency } from '@/lib/format';

export default function BookstoreIndex({ products }) {
    return (
        <PublicLayout>
            <Head title="Bookstore" />

            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <p className="qualification-label">JGLC Publications</p>
                <h1 className="mt-2 font-display text-3xl font-bold text-text">Bookstore</h1>
                <p className="mt-2 max-w-2xl text-sm text-muted">Books, manuals, and toolkits from Jolax Global Leadership Centre and Yemi Adebanjo.</p>

                {products.length === 0 ? (
                    <p className="mt-10 text-sm text-muted">The bookstore is being stocked — check back shortly.</p>
                ) : (
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((p) => (
                            <Link key={p.slug} href={route('bookstore.show', p.slug)} className="card flex flex-col p-5 hover:border-primary">
                                <div className="aspect-[3/4] rounded-lg bg-gradient-to-br from-primary to-primary-dark" />
                                <span className="mt-3 pill bg-primary-light text-primary uppercase">{p.type}</span>
                                <p className="mt-2 font-display font-semibold text-text">{p.title}</p>
                                <p className="mt-1 line-clamp-2 text-sm text-muted">{p.description}</p>
                                <p className="mt-auto pt-3 font-semibold text-primary">{formatCurrency(p.price, p.currency)}</p>
                                {!p.in_stock && <p className="text-xs text-danger">Out of stock</p>}
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
