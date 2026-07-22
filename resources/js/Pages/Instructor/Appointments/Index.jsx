import { Head, Link } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { formatCurrency } from '@/lib/format';
import { buildInstructorNav } from '@/lib/instructorNav';

export default function InstructorAppointmentsIndex({ services }) {
    return (
        <StaffLayout title="Mentorship &amp; Consulting Services" eyebrow="Instructor Console" nav={buildInstructorNav()}>
            <Head title="My Services" />

            <div className="mb-4 flex justify-end">
                <Link href={route('instructor.appointments.create')} className="btn-primary">+ New Service</Link>
            </div>

            <div className="space-y-4">
                {services.map((s) => (
                    <div key={s.id} className="card flex items-center justify-between gap-4 p-5">
                        <div>
                            <span className="pill bg-primary-light text-primary uppercase">{s.type}</span>
                            <p className="mt-2 font-medium text-text">{s.title}</p>
                            <p className="text-xs text-muted">{s.duration_minutes} min &bull; {s.fee > 0 ? formatCurrency(s.fee, s.currency) : 'Free'} &bull; {s.slots_count} slot{s.slots_count === 1 ? '' : 's'}</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <StatusPill tone={s.is_active ? 'success' : 'neutral'}>{s.is_active ? 'Active' : 'Inactive'}</StatusPill>
                            <Link href={route('instructor.appointments.edit', s.id)} className="text-sm font-medium text-primary hover:underline">Manage</Link>
                        </div>
                    </div>
                ))}
                {services.length === 0 && (
                    <div className="card p-10 text-center text-sm text-muted">You haven&rsquo;t created any mentorship or consulting services yet.</div>
                )}
            </div>
        </StaffLayout>
    );
}
