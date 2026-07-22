import { Head, useForm, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import { buildAdminNav } from '@/lib/adminNav';

export default function AdminPostEdit({ post }) {
    const { auth } = usePage().props;
    const { data, setData, post: submitPost, put, processing, errors } = useForm({
        title: post?.title ?? '',
        excerpt: post?.excerpt ?? '',
        body: post?.body ?? '',
        category: post?.category ?? '',
        status: post?.status ?? 'draft',
    });

    function submit(e) {
        e.preventDefault();
        if (post) {
            put(route('admin.posts.update', post.id));
        } else {
            submitPost(route('admin.posts.store'));
        }
    }

    return (
        <StaffLayout title={post ? 'Edit Article' : 'New Article'} eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title={post ? 'Edit Article' : 'New Article'} />

            <form onSubmit={submit} className="card mx-auto max-w-3xl space-y-4 p-6">
                <div>
                    <label className="text-sm font-medium text-text">Title</label>
                    <input value={data.title} onChange={(e) => setData('title', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    {errors.title && <p className="mt-1 text-xs text-danger">{errors.title}</p>}
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Excerpt</label>
                    <textarea rows={2} value={data.excerpt} onChange={(e) => setData('excerpt', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    {errors.excerpt && <p className="mt-1 text-xs text-danger">{errors.excerpt}</p>}
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Body</label>
                    <textarea rows={12} value={data.body} onChange={(e) => setData('body', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    {errors.body && <p className="mt-1 text-xs text-danger">{errors.body}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium text-text">Category</label>
                        <input value={data.category} onChange={(e) => setData('category', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Status</label>
                        <select value={data.status} onChange={(e) => setData('status', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary">
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                        </select>
                    </div>
                </div>
                <button type="submit" disabled={processing} className="btn-primary">Save Article</button>
            </form>
        </StaffLayout>
    );
}
