import { Head, useForm, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import { buildAdminNav } from '@/lib/adminNav';

export default function AdminResourceEdit({ resource }) {
    const { auth } = usePage().props;
    const { data, setData, post, put, processing, errors } = useForm({
        title: resource?.title ?? '',
        description: resource?.description ?? '',
        type: resource?.type ?? 'white_paper',
        category: resource?.category ?? '',
        access_level: resource?.access_level ?? 'registered',
        is_published: resource?.is_published ?? true,
        file: null,
    });

    function submit(e) {
        e.preventDefault();
        if (resource) {
            put(route('admin.resources.update', resource.id), { forceFormData: true });
        } else {
            post(route('admin.resources.store'), { forceFormData: true });
        }
    }

    return (
        <StaffLayout title={resource ? 'Edit Resource' : 'New Resource'} eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title={resource ? 'Edit Resource' : 'New Resource'} />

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
                            <option value="white_paper">White Paper</option>
                            <option value="case_study">Case Study</option>
                            <option value="template">Template</option>
                            <option value="toolkit">Toolkit</option>
                            <option value="research_publication">Research Publication</option>
                            <option value="reading">Reading</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Category</label>
                        <input value={data.category} onChange={(e) => setData('category', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Access Level</label>
                    <select value={data.access_level} onChange={(e) => setData('access_level', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary">
                        <option value="public">Public (anyone)</option>
                        <option value="registered">Registered Learners</option>
                        <option value="premium">Premium</option>
                    </select>
                </div>
                <div>
                    <label className="text-sm font-medium text-text">File {resource && '(leave blank to keep existing)'}</label>
                    <input type="file" onChange={(e) => setData('file', e.target.files[0])} className="mt-1 w-full text-sm" />
                    {errors.file && <p className="mt-1 text-xs text-danger">{errors.file}</p>}
                </div>
                <label className="flex items-center gap-2 text-sm text-text">
                    <input type="checkbox" checked={data.is_published} onChange={(e) => setData('is_published', e.target.checked)} className="rounded border-border text-primary focus:ring-primary" />
                    Published
                </label>
                <button type="submit" disabled={processing} className="btn-primary">Save Resource</button>
            </form>
        </StaffLayout>
    );
}
