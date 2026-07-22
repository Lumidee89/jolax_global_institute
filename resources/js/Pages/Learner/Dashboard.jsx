import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import StatTile from '@/Components/Shared/StatTile';
import ProgressBar from '@/Components/Shared/ProgressBar';
import StatusPill from '@/Components/Shared/StatusPill';

const STATUS_TONE = { active: 'accent', completed: 'success', expired: 'danger' };

export default function Dashboard({ continueLearning, stats, enrollments }) {
    const { auth } = usePage().props;

    return (
        <AppLayout title={`Welcome back, ${auth.user.name.split(' ')[0]}`}>
            <Head title="Dashboard" />

            {continueLearning ? (
                <div className="card mb-8 overflow-hidden bg-gradient-to-br from-primary to-primary-dark p-8 text-white">
                    <span className="pill bg-white/15 text-white">Continue Learning</span>
                    <h2 className="mt-3 font-display text-2xl font-bold">
                        {continueLearning.course.title.replace('Professional Certificate in ', '')}
                    </h2>
                    <div className="mt-4 max-w-md">
                        <ProgressBar percent={continueLearning.progress_percent} />
                        <p className="mt-1 text-xs text-white/70">{Math.round(continueLearning.progress_percent)}% complete</p>
                    </div>
                    <Link href={route('learning.index')} className="mt-5 inline-block rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-primary hover:bg-white/90">
                        Resume Learning
                    </Link>
                </div>
            ) : (
                <div className="card mb-8 p-8 text-center">
                    <p className="font-display text-lg font-semibold text-text">You&rsquo;re not enrolled in any courses yet.</p>
                    <Link href={route('courses.index')} className="btn-primary mt-4 inline-block">Browse Professional Courses</Link>
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-3">
                <StatTile label="Enrolled Courses" value={stats.enrolled} accent="primary" />
                <StatTile label="Completed" value={stats.completed} accent="success" />
                <StatTile label="Certificates Earned" value={stats.certificates} accent="accent" />
            </div>

            {enrollments.length > 0 && (
                <div className="card mt-8 p-6">
                    <div className="flex items-center justify-between">
                        <p className="font-display font-semibold text-text">Current Enrolments</p>
                        <Link href={route('learning.index')} className="text-sm font-medium text-primary hover:underline">View All</Link>
                    </div>
                    <div className="mt-4 space-y-4">
                        {enrollments.map((e, i) => (
                            <div key={i} className="flex items-center justify-between gap-4 border-t border-border pt-4 first:border-t-0 first:pt-0">
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-text">{e.course.title.replace('Professional Certificate in ', '')}</p>
                                    <div className="mt-1.5 max-w-xs"><ProgressBar percent={e.progress_percent} /></div>
                                </div>
                                <StatusPill tone={STATUS_TONE[e.status] ?? 'neutral'}>{e.status}</StatusPill>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
