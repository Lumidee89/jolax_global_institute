import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import CourseBuilderTabs from '@/Components/Shared/CourseBuilderTabs';
import { buildInstructorNav } from '@/lib/instructorNav';
import { formatDuration } from '@/lib/format';

const inputClass = 'mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary';

function AddModuleForm({ course }) {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    function submit(e) {
        e.preventDefault();
        router.post(route('instructor.modules.store', course.slug), { title, description }, {
            preserveScroll: true,
            onSuccess: () => {
                setTitle('');
                setDescription('');
                setOpen(false);
            },
        });
    }

    if (!open) {
        return (
            <button onClick={() => setOpen(true)} className="btn-secondary w-full justify-center">
                + Add Module
            </button>
        );
    }

    return (
        <form onSubmit={submit} className="card space-y-3 p-5">
            <p className="font-display text-sm font-semibold text-text">New Module</p>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Module title" required className={inputClass.replace('mt-1 ', '')} />
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description (optional)" rows={2} className={inputClass.replace('mt-1 ', '')} />
            <div className="flex gap-2">
                <button type="submit" className="btn-primary">Add Module</button>
                <button type="button" onClick={() => setOpen(false)} className="btn-secondary">Cancel</button>
            </div>
        </form>
    );
}

function AddLessonForm({ course, module, onDone }) {
    const [title, setTitle] = useState('');
    const [type, setType] = useState('video');
    const [content, setContent] = useState('');
    const [durationSeconds, setDurationSeconds] = useState(300);
    const [isPreviewable, setIsPreviewable] = useState(false);

    function submit(e) {
        e.preventDefault();
        router.post(route('instructor.lessons.store', [course.slug, module.id]), {
            title, type, content, duration_seconds: durationSeconds, is_previewable: isPreviewable,
        }, {
            preserveScroll: true,
            onSuccess: onDone,
        });
    }

    return (
        <form onSubmit={submit} className="mt-3 space-y-3 rounded-md border border-border bg-bg p-4">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Lesson title" required className={inputClass.replace('mt-1 ', '')} />
            <div className="grid grid-cols-2 gap-3">
                <select value={type} onChange={(e) => setType(e.target.value)} className={inputClass.replace('mt-1 ', '')}>
                    <option value="video">Video</option>
                    <option value="reading">Reading</option>
                </select>
                <input type="number" min="0" value={durationSeconds} onChange={(e) => setDurationSeconds(Number(e.target.value))} placeholder="Duration (seconds)" className={inputClass.replace('mt-1 ', '')} />
            </div>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Lesson description / reading content" rows={2} className={inputClass.replace('mt-1 ', '')} />
            <label className="flex items-center gap-2 text-xs text-text">
                <input type="checkbox" checked={isPreviewable} onChange={(e) => setIsPreviewable(e.target.checked)} className="rounded border-border text-primary focus:ring-primary" />
                Free preview lesson
            </label>
            <div className="flex gap-2">
                <button type="submit" className="btn-primary px-3 py-1.5 text-xs">Add Lesson</button>
                <button type="button" onClick={onDone} className="btn-secondary px-3 py-1.5 text-xs">Cancel</button>
            </div>
        </form>
    );
}

function LessonRow({ course, lesson, isFirst, isLast }) {
    const isAssessment = lesson.type === 'assessment';

    function destroy() {
        if (confirm('Delete this lesson?')) {
            router.delete(route('instructor.lessons.destroy', [course.slug, lesson.id]), { preserveScroll: true });
        }
    }

    function move(direction) {
        router.post(route('instructor.lessons.move', [course.slug, lesson.id]), { direction }, { preserveScroll: true });
    }

    return (
        <div className="flex items-center justify-between gap-3 border-t border-border py-2.5 text-sm first:border-t-0">
            <div className="flex items-center gap-2">
                <StatusPill tone={isAssessment ? 'accent' : 'neutral'}>{lesson.type}</StatusPill>
                <span className="text-text">{lesson.title}</span>
                {lesson.is_previewable && <span className="text-xs text-muted">&bull; preview</span>}
                {lesson.duration_seconds > 0 && <span className="text-xs text-muted">&bull; {formatDuration(lesson.duration_seconds)}</span>}
            </div>
            {isAssessment ? (
                <Link href={route('instructor.quiz.edit', course.slug)} className="text-xs font-semibold text-primary hover:underline">
                    Manage in Quiz tab &rarr;
                </Link>
            ) : (
                <div className="flex items-center gap-3">
                    <button onClick={() => move('up')} disabled={isFirst} className="text-muted hover:text-text disabled:opacity-30">&uarr;</button>
                    <button onClick={() => move('down')} disabled={isLast} className="text-muted hover:text-text disabled:opacity-30">&darr;</button>
                    <Link href={route('instructor.lessons.edit', [course.slug, lesson.id])} className="text-xs font-semibold text-primary hover:underline">
                        Edit Content
                    </Link>
                    <button onClick={destroy} className="text-xs text-danger hover:underline">Delete</button>
                </div>
            )}
        </div>
    );
}

function ModuleCard({ course, module, isFirst, isLast }) {
    const [addingLesson, setAddingLesson] = useState(false);
    const nonAssessmentLessons = module.lessons.filter((l) => l.type !== 'assessment');

    function destroy() {
        if (confirm('Delete this module and all its lessons?')) {
            router.delete(route('instructor.modules.destroy', [course.slug, module.id]), { preserveScroll: true });
        }
    }

    function move(direction) {
        router.post(route('instructor.modules.move', [course.slug, module.id]), { direction }, { preserveScroll: true });
    }

    return (
        <div className="card p-5">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="font-display font-semibold text-text">{module.title}</p>
                    {module.description && <p className="mt-1 text-sm text-muted">{module.description}</p>}
                </div>
                <div className="flex items-center gap-3 shrink-0">
                    <button onClick={() => move('up')} disabled={isFirst} className="text-muted hover:text-text disabled:opacity-30">&uarr;</button>
                    <button onClick={() => move('down')} disabled={isLast} className="text-muted hover:text-text disabled:opacity-30">&darr;</button>
                    <button onClick={destroy} className="text-xs text-danger hover:underline">Delete Module</button>
                </div>
            </div>

            <div className="mt-3">
                {module.lessons.map((lesson, i) => (
                    <LessonRow
                        key={lesson.id}
                        course={course}
                        lesson={lesson}
                        isFirst={i === 0}
                        isLast={i === nonAssessmentLessons.length - 1 && lesson.type !== 'assessment'}
                    />
                ))}
                {module.lessons.length === 0 && <p className="py-2 text-sm text-muted">No lessons yet.</p>}
            </div>

            {addingLesson ? (
                <AddLessonForm course={course} module={module} onDone={() => setAddingLesson(false)} />
            ) : (
                <button onClick={() => setAddingLesson(true)} className="mt-3 text-sm font-semibold text-primary hover:underline">
                    + Add Lesson
                </button>
            )}
        </div>
    );
}

export default function InstructorCourseCurriculum({ course, modules }) {
    const { flash } = usePage().props;

    return (
        <StaffLayout title="Curriculum" eyebrow="Instructor Console" nav={buildInstructorNav()}>
            <Head title="Curriculum" />

            <CourseBuilderTabs course={course} active="curriculum" />

            {flash?.success && <div className="mb-4 rounded-md bg-success-light px-4 py-3 text-sm text-success">{flash.success}</div>}
            {flash?.error && <div className="mb-4 rounded-md bg-danger-light px-4 py-3 text-sm text-danger">{flash.error}</div>}

            <div className="space-y-4">
                {modules.map((module, i) => (
                    <ModuleCard key={module.id} course={course} module={module} isFirst={i === 0} isLast={i === modules.length - 1} />
                ))}
                {modules.length === 0 && (
                    <p className="text-sm text-muted">This course has no modules yet — add the first one below.</p>
                )}
                <AddModuleForm course={course} />
            </div>
        </StaffLayout>
    );
}
