import { Head, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import CourseBuilderTabs from '@/Components/Shared/CourseBuilderTabs';
import { buildInstructorNav } from '@/lib/instructorNav';

const inputClass = 'mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary';
const MCQ_KEYS = ['a', 'b', 'c', 'd'];

function AssessmentSettingsForm({ course, assessment }) {
    const { data, setData, put, processing, errors } = useForm({
        title: assessment.title,
        instructions: assessment.instructions ?? '',
        pass_mark: assessment.pass_mark,
        max_attempts: assessment.max_attempts,
        time_limit_minutes: assessment.time_limit_minutes,
    });

    function submit(e) {
        e.preventDefault();
        put(route('instructor.quiz.update', course.slug));
    }

    return (
        <form onSubmit={submit} className="card space-y-4 p-6">
            <p className="font-display font-semibold text-text">Quiz Settings</p>
            <div>
                <label className="text-sm font-medium text-text">Title</label>
                <input value={data.title} onChange={(e) => setData('title', e.target.value)} className={inputClass} />
                {errors.title && <p className="mt-1 text-xs text-danger">{errors.title}</p>}
            </div>
            <div>
                <label className="text-sm font-medium text-text">Instructions</label>
                <textarea rows={2} value={data.instructions} onChange={(e) => setData('instructions', e.target.value)} className={inputClass} />
            </div>
            <div className="grid grid-cols-3 gap-4">
                <div>
                    <label className="text-sm font-medium text-text">Pass Mark (%)</label>
                    <input type="number" min="1" max="100" value={data.pass_mark} onChange={(e) => setData('pass_mark', Number(e.target.value))} className={inputClass} />
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Max Attempts</label>
                    <input type="number" min="1" value={data.max_attempts} onChange={(e) => setData('max_attempts', Number(e.target.value))} className={inputClass} />
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Time Limit (min)</label>
                    <input type="number" min="1" value={data.time_limit_minutes ?? ''} onChange={(e) => setData('time_limit_minutes', e.target.value ? Number(e.target.value) : null)} placeholder="No limit" className={inputClass} />
                </div>
            </div>
            <button type="submit" disabled={processing} className="btn-primary">Save Quiz Settings</button>
        </form>
    );
}

function QuestionForm({ course, question, onDone }) {
    const isEdit = !!question;
    const [type, setType] = useState(question?.type ?? 'multiple_choice');
    const [prompt, setPrompt] = useState(question?.prompt ?? '');
    const [points, setPoints] = useState(question?.points ?? 1);
    const [options, setOptions] = useState(
        question?.type === 'multiple_choice' && question?.options
            ? question.options
            : MCQ_KEYS.map((key) => ({ key, label: '' }))
    );
    const [correctAnswer, setCorrectAnswer] = useState(question?.correct_answer?.[0] ?? '');

    function submit(e) {
        e.preventDefault();
        const payload = {
            type,
            prompt,
            points,
            correct_answer: correctAnswer,
            options: type === 'multiple_choice' ? options.filter((o) => o.label.trim() !== '') : undefined,
        };

        const onSuccess = () => onDone();

        if (isEdit) {
            router.put(route('instructor.quiz.questions.update', [course.slug, question.id]), payload, { preserveScroll: true, onSuccess });
        } else {
            router.post(route('instructor.quiz.questions.store', course.slug), payload, { preserveScroll: true, onSuccess });
        }
    }

    return (
        <form onSubmit={submit} className="space-y-3 rounded-md border border-border bg-bg p-4">
            <div className="grid grid-cols-2 gap-3">
                <select value={type} onChange={(e) => setType(e.target.value)} className={inputClass.replace('mt-1 ', '')}>
                    <option value="multiple_choice">Multiple Choice</option>
                    <option value="true_false">True / False</option>
                </select>
                <input type="number" min="1" value={points} onChange={(e) => setPoints(Number(e.target.value))} placeholder="Points" className={inputClass.replace('mt-1 ', '')} />
            </div>
            <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Question prompt" required rows={2} className={inputClass.replace('mt-1 ', '')} />

            {type === 'multiple_choice' ? (
                <div className="space-y-2">
                    {options.map((opt, i) => (
                        <div key={opt.key} className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="correct"
                                checked={correctAnswer === opt.key}
                                onChange={() => setCorrectAnswer(opt.key)}
                                className="text-primary focus:ring-primary"
                            />
                            <span className="w-5 text-xs uppercase text-muted">{opt.key}</span>
                            <input
                                value={opt.label}
                                onChange={(e) => {
                                    const next = [...options];
                                    next[i] = { ...opt, label: e.target.value };
                                    setOptions(next);
                                }}
                                placeholder={`Option ${opt.key.toUpperCase()}`}
                                className="flex-1 rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                            />
                        </div>
                    ))}
                    <p className="text-xs text-muted">Select the radio button next to the correct answer.</p>
                </div>
            ) : (
                <div className="flex gap-4">
                    {['true', 'false'].map((val) => (
                        <label key={val} className="flex items-center gap-2 text-sm capitalize text-text">
                            <input type="radio" name="correct" checked={correctAnswer === val} onChange={() => setCorrectAnswer(val)} className="text-primary focus:ring-primary" />
                            {val}
                        </label>
                    ))}
                </div>
            )}

            <div className="flex gap-2">
                <button type="submit" className="btn-primary px-3 py-1.5 text-xs">{isEdit ? 'Save Question' : 'Add Question'}</button>
                <button type="button" onClick={onDone} className="btn-secondary px-3 py-1.5 text-xs">Cancel</button>
            </div>
        </form>
    );
}

function QuestionRow({ course, question }) {
    const [editing, setEditing] = useState(false);

    function destroy() {
        if (confirm('Delete this question?')) {
            router.delete(route('instructor.quiz.questions.destroy', [course.slug, question.id]), { preserveScroll: true });
        }
    }

    if (editing) {
        return <div className="border-t border-border py-3 first:border-t-0"><QuestionForm course={course} question={question} onDone={() => setEditing(false)} /></div>;
    }

    return (
        <div className="border-t border-border py-3 first:border-t-0">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <div className="flex items-center gap-2">
                        <StatusPill tone="neutral">{question.type.replace('_', ' ')}</StatusPill>
                        <span className="text-xs text-muted">{question.points} pt{question.points > 1 ? 's' : ''}</span>
                    </div>
                    <p className="mt-1 text-sm text-text">{question.prompt}</p>
                    <ul className="mt-2 space-y-0.5 text-xs text-muted">
                        {(question.options ?? []).map((opt) => (
                            <li key={opt.key} className={question.correct_answer?.[0] === opt.key ? 'font-semibold text-success' : ''}>
                                {opt.key.toUpperCase()}. {opt.label}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex shrink-0 gap-3">
                    <button onClick={() => setEditing(true)} className="text-xs font-semibold text-primary hover:underline">Edit</button>
                    <button onClick={destroy} className="text-xs text-danger hover:underline">Delete</button>
                </div>
            </div>
        </div>
    );
}

export default function InstructorCourseQuiz({ course, assessment, questions }) {
    const { flash } = usePage().props;
    const [adding, setAdding] = useState(false);

    return (
        <StaffLayout title="Quiz" eyebrow="Instructor Console" nav={buildInstructorNav()}>
            <Head title="Quiz" />

            <CourseBuilderTabs course={course} active="quiz" />

            {flash?.success && <div className="mb-4 rounded-md bg-success-light px-4 py-3 text-sm text-success">{flash.success}</div>}
            {flash?.error && <div className="mb-4 rounded-md bg-danger-light px-4 py-3 text-sm text-danger">{flash.error}</div>}

            <div className="space-y-6">
                <AssessmentSettingsForm course={course} assessment={assessment} />

                <div className="card p-6">
                    <p className="font-display font-semibold text-text">Questions</p>
                    <div className="mt-2">
                        {questions.map((q) => <QuestionRow key={q.id} course={course} question={q} />)}
                        {questions.length === 0 && <p className="py-3 text-sm text-muted">No questions yet.</p>}
                    </div>

                    {adding ? (
                        <div className="mt-3">
                            <QuestionForm course={course} onDone={() => setAdding(false)} />
                        </div>
                    ) : (
                        <button onClick={() => setAdding(true)} className="mt-3 text-sm font-semibold text-primary hover:underline">
                            + Add Question
                        </button>
                    )}
                </div>
            </div>
        </StaffLayout>
    );
}
