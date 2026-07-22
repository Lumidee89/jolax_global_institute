import { Head, useForm, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import { buildAdminNav } from '@/lib/adminNav';

function toLocalInput(value) {
    if (!value) return '';
    const d = new Date(value);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function AdminEventEdit({ event }) {
    const { auth } = usePage().props;
    const { data, setData, post, put, processing, errors } = useForm({
        title: event?.title ?? '',
        description: event?.description ?? '',
        type: event?.type ?? 'webinar',
        fee: event?.fee ?? 0,
        currency: event?.currency ?? 'NGN',
        starts_at: toLocalInput(event?.starts_at),
        ends_at: toLocalInput(event?.ends_at),
        location: event?.location ?? 'Online',
        capacity: event?.capacity ?? '',
        status: event?.status ?? 'draft',
    });

    function submit(e) {
        e.preventDefault();
        if (event) {
            put(route('admin.events.update', event.id));
        } else {
            post(route('admin.events.store'));
        }
    }

    return (
        <StaffLayout title={event ? 'Edit Event' : 'New Event'} eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title={event ? 'Edit Event' : 'New Event'} />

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
                            <option value="webinar">Webinar</option>
                            <option value="masterclass">Masterclass</option>
                            <option value="conference">Conference</option>
                            <option value="workshop">Workshop</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Location</label>
                        <input value={data.location} onChange={(e) => setData('location', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium text-text">Starts At</label>
                        <input type="datetime-local" value={data.starts_at} onChange={(e) => setData('starts_at', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                        {errors.starts_at && <p className="mt-1 text-xs text-danger">{errors.starts_at}</p>}
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Ends At</label>
                        <input type="datetime-local" value={data.ends_at} onChange={(e) => setData('ends_at', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    <div>
                        <label className="text-sm font-medium text-text">Fee</label>
                        <input type="number" min="0" value={data.fee} onChange={(e) => setData('fee', Number(e.target.value))} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Currency</label>
                        <input value={data.currency} onChange={(e) => setData('currency', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Capacity</label>
                        <input type="number" min="1" value={data.capacity} onChange={(e) => setData('capacity', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Status</label>
                    <select value={data.status} onChange={(e) => setData('status', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary">
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
                <button type="submit" disabled={processing} className="btn-primary">Save Event</button>
            </form>
        </StaffLayout>
    );
}
