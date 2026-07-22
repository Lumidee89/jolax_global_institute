import { Link } from '@inertiajs/react';

function LessonIcon({ status, locked }) {
    if (locked) {
        return (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted">
                <rect x="5" y="11" width="14" height="9" rx="1" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
        );
    }
    if (status === 'completed') {
        return (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success">
                <circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />
            </svg>
        );
    }
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
            <circle cx="12" cy="12" r="10" /><path d="M10 8l6 4-6 4V8Z" />
        </svg>
    );
}

export default function CurriculumSidebar({ course, modules, activeLessonId, progressByLessonId = {}, sequential = true }) {
    let seenIncomplete = false;

    return (
        <div className="card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Curriculum Structure</p>
            <div className="mt-3 space-y-4">
                {modules.map((module, mi) => (
                    <div key={module.id}>
                        <p className="mb-2 text-sm font-semibold text-text">
                            M{mi + 1}: {module.title}
                        </p>
                        <div className="space-y-1">
                            {module.lessons.map((lesson) => {
                                const status = progressByLessonId[lesson.id]?.status ?? 'not_started';
                                const locked = sequential && seenIncomplete && lesson.id !== activeLessonId;
                                if (status !== 'completed') seenIncomplete = true;

                                const content = (
                                    <span className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm ${
                                        lesson.id === activeLessonId ? 'bg-primary-light text-primary font-medium' : 'text-text/80'
                                    } ${locked ? 'opacity-50' : 'hover:bg-bg'}`}>
                                        <LessonIcon status={status} locked={locked} />
                                        {lesson.title}
                                    </span>
                                );

                                return locked ? (
                                    <div key={lesson.id}>{content}</div>
                                ) : (
                                    <Link
                                        key={lesson.id}
                                        href={lesson.type === 'assessment'
                                            ? route('learning.assessment.show', [course.slug, lesson.assessment_id])
                                            : route('learning.lesson', [course.slug, lesson.id])}
                                    >
                                        {content}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
