import { Head, useForm, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';

export default function GradingShow({ attempt, answers }) {
    const { auth } = usePage().props;
    const manualAnswers = answers.filter((a) => !a.auto_graded);

    const { data, setData, post, processing } = useForm({
        points: Object.fromEntries(answers.map((a) => [a.id, a.points_awarded ?? 0])),
    });

    function submit(e) {
        e.preventDefault();
        post(route('admin.grading.grade', attempt.id));
    }

    return (
        <StaffLayout title="Review Submission" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title={`Grading — ${attempt.learner}`} />

            <div className="card p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-display text-lg font-semibold text-text">{attempt.assessment}</p>
                        <p className="text-sm text-muted">{attempt.learner} &bull; {attempt.course}</p>
                    </div>
                    <StatusPill tone={attempt.status === 'passed' ? 'success' : attempt.status === 'failed' ? 'danger' : 'warning'}>
                        {attempt.status}
                    </StatusPill>
                </div>
                <p className="mt-2 text-2xl font-bold text-primary">{attempt.score_percent ?? '—'}%</p>
                <p className="text-xs text-muted">Pass mark: {attempt.pass_mark}%</p>
            </div>

            <form onSubmit={submit} className="card mt-6 space-y-6 p-6">
                {answers.map((a, i) => (
                    <div key={a.id} className="border-t border-border pt-4 first:border-t-0 first:pt-0">
                        <p className="text-sm font-medium text-text">{i + 1}. {a.prompt}</p>
                        <p className="mt-1 text-sm text-muted">
                            Response: {Array.isArray(a.response) ? a.response.join(', ') : JSON.stringify(a.response)}
                        </p>

                        {a.auto_graded ? (
                            <StatusPill tone={a.is_correct ? 'success' : 'danger'}>
                                {a.is_correct ? 'Auto-graded: Correct' : 'Auto-graded: Incorrect'} ({a.points_awarded}/{a.max_points} pts)
                            </StatusPill>
                        ) : (
                            <div className="mt-2 flex items-center gap-2">
                                <label className="text-xs text-muted">Points (max {a.max_points})</label>
                                <input
                                    type="number"
                                    min="0"
                                    max={a.max_points}
                                    value={data.points[a.id]}
                                    onChange={(e) => setData('points', { ...data.points, [a.id]: Number(e.target.value) })}
                                    className="w-20 rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                                />
                            </div>
                        )}
                    </div>
                ))}

                {manualAnswers.length > 0 ? (
                    <button type="submit" disabled={processing} className="btn-primary">Submit Grade</button>
                ) : (
                    <p className="text-xs text-muted">All questions in this assessment were auto-graded.</p>
                )}
            </form>
        </StaffLayout>
    );
}
