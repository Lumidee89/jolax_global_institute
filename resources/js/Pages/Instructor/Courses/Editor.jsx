import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import StaffLayout from '@/Layouts/StaffLayout';
import { buildInstructorNav } from '@/lib/instructorNav';

function LessonDetailsForm({ course, lesson }) {
    const { data, setData, put, processing, errors, recentlySuccessful } = useForm({
        title: lesson.title,
        content: lesson.content ?? '',
        duration_seconds: lesson.duration_seconds ?? 0,
        is_previewable: lesson.is_previewable,
        video: null,
    });

    function submit(e) {
        e.preventDefault();
        put(route('instructor.lessons.update', [course.slug, lesson.id]), { forceFormData: true });
    }

    return (
        <form onSubmit={submit} className="card space-y-4 p-6">
            <p className="font-display font-semibold text-text">Lesson Details</p>
            <div>
                <label className="text-sm font-medium text-text">Title</label>
                <input
                    value={data.title}
                    onChange={(e) => setData('title', e.target.value)}
                    className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                />
                {errors.title && <p className="mt-1 text-xs text-danger">{errors.title}</p>}
            </div>
            <div>
                <label className="text-sm font-medium text-text">Lesson Description</label>
                <textarea
                    rows={3}
                    value={data.content}
                    onChange={(e) => setData('content', e.target.value)}
                    className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-sm font-medium text-text">Duration (seconds)</label>
                    <input
                        type="number"
                        value={data.duration_seconds}
                        onChange={(e) => setData('duration_seconds', Number(e.target.value))}
                        className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                    />
                </div>
                <div className="flex items-end pb-2">
                    <label className="flex items-center gap-2 text-sm text-text">
                        <input
                            type="checkbox"
                            checked={data.is_previewable}
                            onChange={(e) => setData('is_previewable', e.target.checked)}
                            className="rounded border-border text-primary focus:ring-primary"
                        />
                        Free preview lesson
                    </label>
                </div>
            </div>
            <div>
                <label className="text-sm font-medium text-text">Replace Video</label>
                <input
                    type="file"
                    accept="video/mp4,video/quicktime"
                    onChange={(e) => setData('video', e.target.files[0])}
                    className="mt-1 w-full text-sm"
                />
                {errors.video && <p className="mt-1 text-xs text-danger">{errors.video}</p>}
            </div>
            <div className="flex items-center gap-3">
                <button type="submit" disabled={processing} className="btn-primary">Save Lesson</button>
                {recentlySuccessful && <span className="text-xs text-success">Saved.</span>}
            </div>
        </form>
    );
}

function TranscriptEditor({ course, lesson, transcript }) {
    const [segments, setSegments] = useState(transcript.segments.length ? transcript.segments : [{ start: 0, end: 5, text: '' }]);
    const { post, processing, transform, recentlySuccessful } = useForm({});

    function updateSegment(i, key, value) {
        setSegments((prev) => prev.map((s, idx) => (idx === i ? { ...s, [key]: value } : s)));
    }

    function addSegment() {
        const last = segments[segments.length - 1];
        setSegments((prev) => [...prev, { start: last ? last.end : 0, end: (last ? last.end : 0) + 5, text: '' }]);
    }

    function removeSegment(i) {
        setSegments((prev) => prev.filter((_, idx) => idx !== i));
    }

    function save(e) {
        e.preventDefault();
        transform(() => ({ segments }));
        post(route('instructor.lessons.transcript.update', [course.slug, lesson.id]), { method: 'put' });
    }

    return (
        <form onSubmit={save} className="card mt-6 p-6">
            <div className="flex items-center justify-between">
                <p className="font-display font-semibold text-text">Synchronized Transcript Editor</p>
                <span className="text-xs text-muted">
                    {transcript.version ? `v${transcript.version} · ${transcript.status}` : 'No approved transcript yet'}
                </span>
            </div>

            <div className="mt-4 space-y-3">
                {segments.map((seg, i) => (
                    <div key={i} className="flex items-start gap-2 border-t border-border pt-3 first:border-t-0 first:pt-0">
                        <div className="flex shrink-0 gap-1">
                            <input
                                type="number"
                                value={seg.start}
                                onChange={(e) => updateSegment(i, 'start', Number(e.target.value))}
                                className="w-16 rounded-md border-border text-xs focus:border-primary focus:ring-primary"
                                title="Start (seconds)"
                            />
                            <input
                                type="number"
                                value={seg.end}
                                onChange={(e) => updateSegment(i, 'end', Number(e.target.value))}
                                className="w-16 rounded-md border-border text-xs focus:border-primary focus:ring-primary"
                                title="End (seconds)"
                            />
                        </div>
                        <textarea
                            value={seg.text}
                            onChange={(e) => updateSegment(i, 'text', e.target.value)}
                            rows={1}
                            className="flex-1 rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                        />
                        <button type="button" onClick={() => removeSegment(i)} className="shrink-0 text-xs text-danger hover:underline">
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-4 flex items-center gap-3">
                <button type="button" onClick={addSegment} className="btn-secondary">+ Add Segment</button>
                <button type="submit" disabled={processing} className="btn-primary">Save Transcript</button>
                {recentlySuccessful && <span className="text-xs text-success">Saved as new approved version.</span>}
            </div>
        </form>
    );
}

export default function CourseEditor({ course, lesson, transcript }) {
    const { flash } = usePage().props;

    return (
        <StaffLayout title={`Editing: ${lesson.title}`} eyebrow="Course Editor" nav={buildInstructorNav()}>
            <Head title={`Edit — ${lesson.title}`} />

            {flash?.success && <div className="mb-4 rounded-md bg-success-light px-4 py-3 text-sm text-success">{flash.success}</div>}

            <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
                <aside className="card p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">Curriculum Structure</p>
                    <div className="mt-3 space-y-4">
                        {course.modules.map((m, mi) => (
                            <div key={m.id}>
                                <p className="mb-1 text-sm font-semibold text-text">Module {mi + 1}: {m.title}</p>
                                <div className="space-y-1">
                                    {m.lessons.map((l) => (
                                        l.type === 'assessment' ? (
                                            <span key={l.id} className="block rounded-md px-2 py-1.5 text-sm text-muted">
                                                {l.title} (assessment)
                                            </span>
                                        ) : (
                                            <Link
                                                key={l.id}
                                                href={route('instructor.lessons.edit', [course.slug, l.id])}
                                                className={`block rounded-md px-2 py-1.5 text-sm ${
                                                    l.id === lesson.id ? 'bg-primary-light font-medium text-primary' : 'text-text/80 hover:bg-bg'
                                                }`}
                                            >
                                                {l.title}
                                            </Link>
                                        )
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link
                        href={route('instructor.lessons.preview', [course.slug, lesson.id])}
                        className="btn-secondary mt-6 w-full"
                    >
                        Preview as Learner
                    </Link>
                </aside>

                <div>
                    <LessonDetailsForm course={course} lesson={lesson} />
                    <TranscriptEditor course={course} lesson={lesson} transcript={transcript} />
                </div>
            </div>
        </StaffLayout>
    );
}
