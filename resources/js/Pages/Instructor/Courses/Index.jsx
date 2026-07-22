import { Head, Link } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildInstructorNav } from '@/lib/instructorNav';

const STATUS_TONE = {
    draft: 'neutral',
    review: 'warning',
    scheduled: 'accent',
    published: 'success',
    closed: 'danger',
    archived: 'danger',
};

export default function InstructorCoursesIndex({ courses }) {
    return (
        <StaffLayout title="Course Management" eyebrow="Instructor Console" nav={buildInstructorNav()}>
            <Head title="My Courses" />

            <div className="mb-4 flex justify-end">
                <Link href={route('instructor.courses.create')} className="btn-primary">
                    + New Course
                </Link>
            </div>

            <div className="space-y-4">
                {courses.map((c) => (
                    <div key={c.slug} className="card p-5">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                                <p className="qualification-label">Professional Certificate in</p>
                                <p className="mt-1 font-display font-semibold text-text">
                                    {c.title.replace('Professional Certificate in ', '')}
                                </p>
                                <p className="mt-1 text-xs text-muted">
                                    {c.learners} learners &bull; {c.lesson_count} lessons &bull; updated {c.updated_at}
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <StatusPill tone={STATUS_TONE[c.status] ?? 'neutral'}>{c.status}</StatusPill>
                                <Link href={route('instructor.courses.curriculum', c.slug)} className="btn-secondary">
                                    Curriculum
                                </Link>
                                <Link href={route('instructor.courses.edit', c.slug)} className="btn-secondary">
                                    Manage
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
                {courses.length === 0 && (
                    <div className="card p-8 text-center">
                        <p className="text-sm text-muted">You haven&rsquo;t created any courses yet.</p>
                        <Link href={route('instructor.courses.create')} className="btn-primary mt-4 inline-block">
                            Create Your First Course
                        </Link>
                    </div>
                )}
            </div>
        </StaffLayout>
    );
}
