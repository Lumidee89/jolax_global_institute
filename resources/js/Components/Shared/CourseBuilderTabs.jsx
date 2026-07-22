import { Link } from '@inertiajs/react';
import StatusPill from '@/Components/Shared/StatusPill';

const TABS = [
    { key: 'settings', label: 'Settings', route: 'instructor.courses.edit' },
    { key: 'curriculum', label: 'Curriculum', route: 'instructor.courses.curriculum' },
    { key: 'quiz', label: 'Quiz', route: 'instructor.quiz.edit' },
];

const STATUS_TONE = {
    draft: 'neutral',
    review: 'warning',
    scheduled: 'accent',
    published: 'success',
    closed: 'danger',
    archived: 'danger',
};

export default function CourseBuilderTabs({ course, active }) {
    return (
        <div className="mb-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="qualification-label">Professional Certificate in</p>
                    <h1 className="mt-1 font-display text-xl font-bold text-text">
                        {course.title.replace('Professional Certificate in ', '')}
                    </h1>
                </div>
                <StatusPill tone={STATUS_TONE[course.status] ?? 'neutral'}>{course.status}</StatusPill>
            </div>
            <div className="mt-4 flex gap-1 border-b border-border">
                {TABS.map((tab) => (
                    <Link
                        key={tab.key}
                        href={route(tab.route, course.slug)}
                        className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium ${
                            active === tab.key ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text'
                        }`}
                    >
                        {tab.label}
                    </Link>
                ))}
            </div>
        </div>
    );
}
