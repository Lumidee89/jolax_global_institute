import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import StatusPill from '@/Components/Shared/StatusPill';

export default function Assessment({ course, assessment, attemptsUsed, hasPassed, currentAttempt, lastResult, questions }) {
    const { flash } = usePage().props;
    const [answers, setAnswers] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const attemptsRemaining = Math.max(0, assessment.max_attempts - attemptsUsed);

    function start() {
        router.post(route('learning.assessment.start', [course.slug, assessment.id]));
    }

    function submit(e) {
        e.preventDefault();
        setSubmitting(true);
        router.post(route('learning.assessment.submit', [course.slug, assessment.id]), { answers }, {
            onFinish: () => setSubmitting(false),
        });
    }

    return (
        <AppLayout title={course.title.replace('Professional Certificate in ', '')}>
            <Head title={assessment.title} />

            {flash?.error && <div className="mb-4 rounded-md bg-danger-light px-4 py-3 text-sm text-danger">{flash.error}</div>}
            {flash?.success && <div className="mb-4 rounded-md bg-success-light px-4 py-3 text-sm text-success">{flash.success}</div>}

            <div className="mx-auto max-w-2xl">
                <p className="qualification-label">Assessment</p>
                <h1 className="mt-1 font-display text-2xl font-bold text-text">{assessment.title}</h1>

                {currentAttempt ? (
                    <form onSubmit={submit} className="card mt-6 space-y-6 p-6">
                        {questions.map((q, i) => (
                            <div key={q.id} className="border-t border-border pt-4 first:border-t-0 first:pt-0">
                                <p className="text-sm font-medium text-text">{i + 1}. {q.prompt}</p>
                                <div className="mt-3 space-y-2">
                                    {q.options?.map((opt) => (
                                        <label key={opt.key} className="flex items-center gap-2 text-sm text-text/90">
                                            <input
                                                type="radio"
                                                name={`q-${q.id}`}
                                                value={opt.key}
                                                checked={answers[q.id] === opt.key}
                                                onChange={() => setAnswers((a) => ({ ...a, [q.id]: opt.key }))}
                                                className="border-border text-primary focus:ring-primary"
                                            />
                                            {opt.label}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                        <button type="submit" disabled={submitting} className="btn-primary w-full">
                            {submitting ? 'Submitting…' : 'Submit Assessment'}
                        </button>
                    </form>
                ) : lastResult ? (
                    <div className="card mt-6 p-6">
                        <div className="flex items-center justify-between">
                            <p className="font-display text-lg font-semibold text-text">Your Result</p>
                            <StatusPill tone={lastResult.status === 'passed' ? 'success' : 'danger'}>{lastResult.status}</StatusPill>
                        </div>
                        <p className="mt-2 text-3xl font-bold text-primary">{lastResult.score_percent}%</p>
                        <p className="text-xs text-muted">Pass mark: {assessment.pass_mark}%</p>

                        <div className="mt-4 space-y-2">
                            {lastResult.answers.map((a, i) => (
                                <div key={i} className="flex items-center justify-between border-t border-border py-2 text-sm">
                                    <span className="text-text/80">{a.question}</span>
                                    <StatusPill tone={a.is_correct ? 'success' : 'danger'}>{a.is_correct ? 'Correct' : 'Incorrect'}</StatusPill>
                                </div>
                            ))}
                        </div>

                        {lastResult.status !== 'passed' && attemptsRemaining > 0 && (
                            <button onClick={start} className="btn-primary mt-6 w-full">
                                Retake Assessment ({attemptsRemaining} attempt{attemptsRemaining === 1 ? '' : 's'} remaining)
                            </button>
                        )}
                        {lastResult.status !== 'passed' && attemptsRemaining === 0 && (
                            <p className="mt-6 text-sm text-muted">
                                You have used all attempts for this assessment. Contact learner support to request an extension.
                            </p>
                        )}
                    </div>
                ) : (
                    <div className="card mt-6 p-6">
                        <p className="text-sm text-muted">{assessment.instructions}</p>
                        <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                            <div><dt className="text-xs text-muted">Questions</dt><dd className="font-semibold text-text">{assessment.question_count}</dd></div>
                            <div><dt className="text-xs text-muted">Pass Mark</dt><dd className="font-semibold text-text">{assessment.pass_mark}%</dd></div>
                            <div><dt className="text-xs text-muted">Attempts Allowed</dt><dd className="font-semibold text-text">{assessment.max_attempts}</dd></div>
                            <div><dt className="text-xs text-muted">Attempts Used</dt><dd className="font-semibold text-text">{attemptsUsed}</dd></div>
                        </dl>
                        <button onClick={start} className="btn-primary mt-6 w-full">Start Assessment</button>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
