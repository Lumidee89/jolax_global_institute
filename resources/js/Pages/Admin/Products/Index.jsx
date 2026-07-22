import { Head, Link, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';
import { formatCurrency } from '@/lib/format';

export default function AdminProductsIndex({ products }) {
    const { auth } = usePage().props;

    return (
        <StaffLayout title="Bookstore Products" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Products" />

            <div className="mb-4 flex justify-end gap-3">
                <Link href={route('admin.product-orders.index')} className="btn-secondary">View Orders</Link>
                <Link href={route('admin.products.create')} className="btn-primary">+ New Product</Link>
            </div>

            <div className="card overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Title</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Orders</th>
                            <th className="p-4">Published</th>
                            <th className="p-4"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <tr key={p.id} className="border-b border-border last:border-0">
                                <td className="p-4 font-medium text-text">{p.title}</td>
                                <td className="p-4 capitalize">{p.type}</td>
                                <td className="p-4">{formatCurrency(p.price, p.currency)}</td>
                                <td className="p-4">{p.orders_count}</td>
                                <td className="p-4"><StatusPill tone={p.is_published ? 'success' : 'neutral'}>{p.is_published ? 'Published' : 'Draft'}</StatusPill></td>
                                <td className="p-4"><Link href={route('admin.products.edit', p.id)} className="text-sm font-medium text-primary hover:underline">Edit</Link></td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr><td colSpan={6} className="p-6 text-center text-sm text-muted">No products yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </StaffLayout>
    );
}
