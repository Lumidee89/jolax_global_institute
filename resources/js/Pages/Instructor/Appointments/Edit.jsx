import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import StaffLayout from '@/Layouts/StaffLayout';
import { formatDate } from '@/lib/format';
import { buildInstructorNav } from '@/lib/instructorNav';

function SlotManager({ service }) {
    const [starts, setStarts] = useState('');
    const [capacity, setCapacity] = useState(1);

    function addSlot(e) {
        e.preventDefault();
        router.post(route('instructor.appointments.slots.store', service.id), { starts_at: starts, capacity }, {
            preserveScroll: true,
            onSuccess: () => setStarts(''),
        });
    }

    function removeSlot(slot) {
        if (confirm('Remove this slot?')) {
            router.delete(route('instructor.appointments.slots.destroy', slot.id), { preserveScroll: true });
        }
    }

    return (
        <div className="card mt-6 p-6">
            <p className="font-display font-semibold text-text">Available Slots</p>
            <div className="mt-4 space-y-2">
                {service.slots?.map((slot) => (
                    <div key={slot.id} className="flex items-center justify-between border-t border-border pt-2 text-sm first:border-t-0 first:pt-0">
                        <span>{formatDate(slot.starts_at, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })} &bull; capacity {slot.capacity}</span>
                        <button onClick={() => removeSlot(slot)} className="text-xs text-danger hover:underline">Remove</button>
                    </div>
                ))}
                {(!service.slots || service.slots.length === 0) && <p className="text-sm text-muted">No slots added yet.</p>}
            </div>

            <form onSubmit={addSlot} className="mt-4 flex items-end gap-2 border-t border-border pt-4">
                <div className="flex-1">
                    <label className="text-xs text-muted">Date &amp; Time</label>
                    <input type="datetime-local" value={starts} onChange={(e) => setStarts(e.target.value)} required className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                </div>
                <div className="w-24">
                    <label className="text-xs text-muted">Capacity</label>
                    <input type="number" min="1" value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                </div>
                <button type="submit" className="btn-primary">Add</button>
            </form>
        </div>
    );
}

export default function InstructorAppointmentEdit({ service }) {
    const { data, setData, post, put, processing } = useForm({
        type: service?.type ?? 'mentorship',
        title: service?.title ?? '',
        description: service?.description ?? '',
        fee: service?.fee ?? 0,
        currency: service?.currency ?? 'NGN',
        duration_minutes: service?.duration_minutes ?? 30,
        is_active: service?.is_active ?? true,
    });

    function submit(e) {
        e.preventDefault();
        if (service) {
            put(route('instructor.appointments.update', service.id));
        } else {
            post(route('instructor.appointments.store'));
        }
    }

    return (
        <StaffLayout title={service ? 'Edit Service' : 'New Service'} eyebrow="Instructor Console" nav={buildInstructorNav()}>
            <Head title={service ? 'Edit Service' : 'New Service'} />

            <form onSubmit={submit} className="card mx-auto max-w-2xl space-y-4 p-6">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium text-text">Type</label>
                        <select value={data.type} onChange={(e) => setData('type', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary">
                            <option value="mentorship">Mentorship</option>
                            <option value="consulting">Individual Consulting</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Duration (minutes)</label>
                        <input type="number" min="5" value={data.duration_minutes} onChange={(e) => setData('duration_minutes', Number(e.target.value))} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Title</label>
                    <input value={data.title} onChange={(e) => setData('title', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Description</label>
                    <textarea rows={3} value={data.description} onChange={(e) => setData('description', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium text-text">Fee (0 = free)</label>
                        <input type="number" min="0" value={data.fee} onChange={(e) => setData('fee', Number(e.target.value))} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Currency</label>
                        <input value={data.currency} onChange={(e) => setData('currency', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                </div>
                <label className="flex items-center gap-2 text-sm text-text">
                    <input type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="rounded border-border text-primary focus:ring-primary" />
                    Active (visible to learners)
                </label>
                <button type="submit" disabled={processing} className="btn-primary">Save Service</button>
            </form>

            {service && <div className="mx-auto max-w-2xl"><SlotManager service={service} /></div>}
        </StaffLayout>
    );
}
