import { Head, router, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';
import { formatCurrency } from '@/lib/format';

const STATUS_TONE = {
    published: 'success',
    draft: 'neutral',
    review: 'warning',
    scheduled: 'accent',
    closed: 'danger',
    archived: 'neutral',
};

export default function AdminCoursesIndex({ courses, statuses }) {
    const { auth } = usePage().props;

    function changeStatus(course, status) {
        router.patch(route('admin.courses.status', course.id), { status }, { preserveScroll: true });
    }

    return (
        <StaffLayout title="Course Oversight" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Courses" />

            <div className="card overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Course</th>
                            <th className="p-4">Instructor</th>
                            <th className="p-4">Learners</th>
                            <th className="p-4">Fee</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map((c) => (
                            <tr key={c.id} className="border-b border-border last:border-0">
                                <td className="p-4">
                                    <p className="font-medium text-text">{c.title.replace('Professional Certificate in ', '')}</p>
                                    <p className="text-xs text-muted">{c.code} &bull; {c.thematic_field}</p>
                                </td>
                                <td className="p-4">{c.instructor ?? '—'}</td>
                                <td className="p-4">{c.enrollments_count}</td>
                                <td className="p-4">{formatCurrency(c.fee, c.currency)}</td>
                                <td className="p-4">
                                    <div className="flex items-center gap-2">
                                        <StatusPill tone={STATUS_TONE[c.status] ?? 'neutral'}>{c.status}</StatusPill>
                                        <select
                                            value={c.status}
                                            onChange={(e) => changeStatus(c, e.target.value)}
                                            className="rounded-md border-border text-xs focus:border-primary focus:ring-primary"
                                        >
                                            {statuses.map((s) => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </StaffLayout>
    );
}
