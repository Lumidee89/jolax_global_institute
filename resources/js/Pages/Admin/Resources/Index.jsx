import { Head, Link, router, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';

export default function AdminResourcesIndex({ resources }) {
    const { auth } = usePage().props;

    function destroy(resource) {
        if (confirm(`Delete "${resource.title}"?`)) {
            router.delete(route('admin.resources.destroy', resource.id));
        }
    }

    return (
        <StaffLayout title="Digital Library" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Resources" />

            <div className="mb-4 flex justify-end">
                <Link href={route('admin.resources.create')} className="btn-primary">+ New Resource</Link>
            </div>

            <div className="card overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Title</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Access</th>
                            <th className="p-4">Published</th>
                            <th className="p-4"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {resources.map((r) => (
                            <tr key={r.id} className="border-b border-border last:border-0">
                                <td className="p-4 font-medium text-text">{r.title}</td>
                                <td className="p-4">{r.type}</td>
                                <td className="p-4"><StatusPill tone={r.access_level === 'public' ? 'success' : 'accent'}>{r.access_level}</StatusPill></td>
                                <td className="p-4">{r.is_published ? 'Yes' : 'No'}</td>
                                <td className="p-4">
                                    <div className="flex gap-3">
                                        <Link href={route('admin.resources.edit', r.id)} className="text-sm font-medium text-primary hover:underline">Edit</Link>
                                        <button onClick={() => destroy(r)} className="text-sm font-medium text-danger hover:underline">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {resources.length === 0 && (
                            <tr><td colSpan={5} className="p-6 text-center text-sm text-muted">No resources yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </StaffLayout>
    );
}
