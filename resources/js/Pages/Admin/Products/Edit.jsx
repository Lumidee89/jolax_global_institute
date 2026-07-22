import { Head, useForm, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import { buildAdminNav } from '@/lib/adminNav';

export default function AdminProductEdit({ product }) {
    const { auth } = usePage().props;
    const { data, setData, post, put, processing, errors } = useForm({
        title: product?.title ?? '',
        description: product?.description ?? '',
        type: product?.type ?? 'digital',
        price: product?.price ?? 0,
        currency: product?.currency ?? 'NGN',
        stock: product?.stock ?? '',
        shipping_cost: product?.shipping_cost ?? '',
        is_published: product?.is_published ?? true,
        file: null,
    });

    function submit(e) {
        e.preventDefault();
        if (product) {
            put(route('admin.products.update', product.id), { forceFormData: true });
        } else {
            post(route('admin.products.store'), { forceFormData: true });
        }
    }

    return (
        <StaffLayout title={product ? 'Edit Product' : 'New Product'} eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title={product ? 'Edit Product' : 'New Product'} />

            <form onSubmit={submit} className="card mx-auto max-w-2xl space-y-4 p-6">
                <div>
                    <label className="text-sm font-medium text-text">Title</label>
                    <input value={data.title} onChange={(e) => setData('title', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    {errors.title && <p className="mt-1 text-xs text-danger">{errors.title}</p>}
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Description</label>
                    <textarea rows={4} value={data.description} onChange={(e) => setData('description', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    {errors.description && <p className="mt-1 text-xs text-danger">{errors.description}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium text-text">Type</label>
                        <select value={data.type} onChange={(e) => setData('type', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary">
                            <option value="digital">Digital</option>
                            <option value="physical">Physical</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Price</label>
                        <input type="number" min="0" value={data.price} onChange={(e) => setData('price', Number(e.target.value))} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                </div>
                {data.type === 'physical' ? (
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-text">Stock</label>
                            <input type="number" min="0" value={data.stock} onChange={(e) => setData('stock', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-text">Shipping Cost</label>
                            <input type="number" min="0" value={data.shipping_cost} onChange={(e) => setData('shipping_cost', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                        </div>
                    </div>
                ) : (
                    <div>
                        <label className="text-sm font-medium text-text">Digital File {product && '(leave blank to keep existing)'}</label>
                        <input type="file" onChange={(e) => setData('file', e.target.files[0])} className="mt-1 w-full text-sm" />
                        {errors.file && <p className="mt-1 text-xs text-danger">{errors.file}</p>}
                    </div>
                )}
                <label className="flex items-center gap-2 text-sm text-text">
                    <input type="checkbox" checked={data.is_published} onChange={(e) => setData('is_published', e.target.checked)} className="rounded border-border text-primary focus:ring-primary" />
                    Published
                </label>
                <button type="submit" disabled={processing} className="btn-primary">Save Product</button>
            </form>
        </StaffLayout>
    );
}
