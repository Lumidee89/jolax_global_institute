import { Head, Link, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import StatTile from '@/Components/Shared/StatTile';
import StatusPill from '@/Components/Shared/StatusPill';
import { buildAdminNav } from '@/lib/adminNav';

const TONE = { submitted: 'warning', passed: 'success', failed: 'danger' };

export default function GradingIndex({ stats, attempts }) {
    const { auth } = usePage().props;

    return (
        <StaffLayout title="Grading &amp; Assessment Centre" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Grading" />

            <div className="grid gap-4 sm:grid-cols-2">
                <StatTile label="Pending Reviews" value={stats.pending} accent="warning" />
                <StatTile label="Graded Attempts" value={stats.graded} accent="success" />
            </div>

            <div className="card mt-6 overflow-x-auto p-0">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-left text-xs uppercase text-muted">
                            <th className="p-4">Learner</th>
                            <th className="p-4">Course</th>
                            <th className="p-4">Assessment</th>
                            <th className="p-4">Score</th>
                            <th className="p-4">Status</th>
                            <th className="p-4"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {attempts.map((a) => (
                            <tr key={a.id} className="border-b border-border last:border-0">
                                <td className="p-4">{a.learner}</td>
                                <td className="max-w-xs truncate p-4">{a.course}</td>
                                <td className="p-4">{a.assessment}</td>
                                <td className="p-4">{a.score_percent ?? '—'}%</td>
                                <td className="p-4"><StatusPill tone={TONE[a.status] ?? 'neutral'}>{a.status}</StatusPill></td>
                                <td className="p-4">
                                    <Link href={route('admin.grading.show', a.id)} className="text-sm font-medium text-primary hover:underline">
                                        Review
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {attempts.length === 0 && (
                            <tr><td colSpan={6} className="p-6 text-center text-sm text-muted">No submitted assessments yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </StaffLayout>
    );
}
