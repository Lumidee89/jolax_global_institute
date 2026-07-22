import { Head, Link, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatTile from '@/Components/Shared/StatTile';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildInstructorNav } from '@/lib/instructorNav';

export default function InstructorDashboard({ stats, courses }) {
    const { auth } = usePage().props;

    return (
        <StaffLayout title={`Welcome back, ${auth.user.name}`} eyebrow="Instructor Console" nav={buildInstructorNav()}>
            <Head title="Instructor Dashboard" />

            <div className="grid gap-4 sm:grid-cols-2">
                <StatTile label="Active Courses" value={stats.activeCourses} accent="primary" />
                <StatTile label="Total Learners" value={stats.totalLearners} accent="accent" />
            </div>

            <div className="card mt-8 p-6">
                <p className="font-display font-semibold text-text">My Assigned Courses</p>
                <div className="mt-4 space-y-3">
                    {courses.map((c) => (
                        <div key={c.slug} className="flex items-center justify-between gap-4 border-t border-border pt-3 first:border-t-0 first:pt-0">
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-text">{c.title.replace('Professional Certificate in ', '')}</p>
                                <p className="text-xs text-muted">{c.learners} learners enrolled</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <StatusPill tone={c.status === 'published' ? 'success' : 'warning'}>{c.status}</StatusPill>
                                <Link href={route('instructor.courses.edit', c.slug)} className="text-sm font-medium text-primary hover:underline">
                                    Edit
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </StaffLayout>
    );
}
