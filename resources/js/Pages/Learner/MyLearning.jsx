import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import ProgressBar from '@/Components/Shared/ProgressBar';

const TABS = [
    { key: 'inProgress', label: 'In Progress' },
    { key: 'completed', label: 'Completed' },
    { key: 'expired', label: 'Expired' },
];

export default function MyLearning({ inProgress, completed, expired }) {
    const [tab, setTab] = useState('inProgress');
    const groups = { inProgress, completed, expired };
    const data = groups[tab];

    return (
        <AppLayout title="My Learning Journey">
            <Head title="My Learning" />

            <div className="border-b border-border">
                <nav className="flex gap-6">
                    {TABS.map((t) => (
                        <button
                            key={t.key}
                            onClick={() => setTab(t.key)}
                            className={`border-b-2 pb-3 text-sm font-semibold ${
                                tab === t.key ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text'
                            }`}
                        >
                            {t.label} ({groups[t.key].length})
                        </button>
                    ))}
                </nav>
            </div>

            {data.length === 0 ? (
                <div className="card mt-8 p-10 text-center">
                    <p className="text-sm text-muted">Nothing here yet.</p>
                    <Link href={route('courses.index')} className="btn-primary mt-4 inline-block">Browse Courses</Link>
                </div>
            ) : (
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    {data.map((enrollment) => (
                        <div key={enrollment.id} className="card p-5">
                            <p className="qualification-label">Professional Certificate in</p>
                            <p className="mt-1 font-display font-semibold text-text">
                                {enrollment.course.title.replace('Professional Certificate in ', '')}
                            </p>
                            <p className="mt-1 text-xs text-muted">{enrollment.course.duration_text}</p>

                            <div className="mt-4">
                                <ProgressBar percent={enrollment.progress_percent} />
                                <p className="mt-1 text-xs text-muted">{Math.round(enrollment.progress_percent)}% complete</p>
                            </div>

                            <Link href={route('courses.show', enrollment.course.slug)} className="btn-primary mt-4 w-full">
                                View Course
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </AppLayout>
    );
}
