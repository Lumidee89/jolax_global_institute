import { Head, Link, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatCurrency } from '@/lib/format';

export default function BookstoreShow({ product }) {
    const { auth } = usePage().props;
    const buyHref = auth.user ? route('bookstore.checkout', product.slug) : route('login');

    return (
        <PublicLayout>
            <Head title={product.title} />

            <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid gap-8 sm:grid-cols-2">
                    <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-primary to-primary-dark" />
                    <div>
                        <span className="pill bg-primary-light text-primary uppercase">{product.type}</span>
                        <h1 className="mt-2 font-display text-2xl font-bold text-text">{product.title}</h1>
                        <p className="mt-4 text-sm leading-relaxed text-muted">{product.description}</p>

                        <div className="card mt-6 p-5">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted">Price</span>
                                <span className="text-xl font-bold text-text">{formatCurrency(product.price, product.currency)}</span>
                            </div>
                            {product.type === 'physical' && product.shipping_cost > 0 && (
                                <div className="mt-1 flex items-center justify-between text-sm text-muted">
                                    <span>Shipping</span>
                                    <span>{formatCurrency(product.shipping_cost, product.currency)}</span>
                                </div>
                            )}
                            <Link href={product.in_stock ? buyHref : '#'} className={`mt-4 block ${product.in_stock ? 'btn-primary' : 'btn-secondary pointer-events-none opacity-50'}`}>
                                {product.in_stock ? 'Buy Now' : 'Out of Stock'}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
