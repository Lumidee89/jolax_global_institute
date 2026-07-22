import { Head, Link, router, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';

export default function AdminPostsIndex({ posts }) {
    const { auth } = usePage().props;

    function destroy(post) {
        if (confirm(`Delete "${post.title}"?`)) {
            router.delete(route('admin.posts.destroy', post.id));
        }
    }

    return (
        <StaffLayout title="Insights &amp; Articles" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Insights" />

            <div className="mb-4 flex justify-end">
                <Link href={route('admin.posts.create')} className="btn-primary">+ New Article</Link>
            </div>

            <div className="card overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Title</th>
                            <th className="p-4">Author</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Status</th>
                            <th className="p-4"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map((p) => (
                            <tr key={p.id} className="border-b border-border last:border-0">
                                <td className="p-4 font-medium text-text">{p.title}</td>
                                <td className="p-4">{p.author}</td>
                                <td className="p-4">{p.category ?? '—'}</td>
                                <td className="p-4"><StatusPill tone={p.status === 'published' ? 'success' : 'neutral'}>{p.status}</StatusPill></td>
                                <td className="p-4">
                                    <div className="flex gap-3">
                                        <Link href={route('admin.posts.edit', p.id)} className="text-sm font-medium text-primary hover:underline">Edit</Link>
                                        <button onClick={() => destroy(p)} className="text-sm font-medium text-danger hover:underline">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {posts.length === 0 && (
                            <tr><td colSpan={5} className="p-6 text-center text-sm text-muted">No articles yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </StaffLayout>
    );
}
