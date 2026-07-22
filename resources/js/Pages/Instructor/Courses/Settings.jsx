import { Head, router, useForm, usePage } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import CourseBuilderTabs from '@/Components/Shared/CourseBuilderTabs';
import CourseFormFields from '@/Components/Shared/CourseFormFields';
import { buildInstructorNav } from '@/lib/instructorNav';

export default function InstructorCourseSettings({ course, thematicFields, canDelete }) {
    const { flash } = usePage().props;
    const { data, setData, put, processing, errors } = useForm({
        title: course.title,
        short_description: course.short_description,
        overview: course.overview ?? '',
        learning_outcomes: course.learning_outcomes,
        intended_participants: course.intended_participants ?? '',
        thematic_field_id: course.thematic_field_id,
        duration_text: course.duration_text ?? '',
        expected_hours: course.expected_hours,
        delivery_mode: course.delivery_mode,
        progression_mode: course.progression_mode,
        access_period_type: course.access_period_type,
        access_period_days: course.access_period_days,
        fee: course.fee,
    });

    function submit(e) {
        e.preventDefault();
        put(route('instructor.courses.update', course.slug));
    }

    function submitForReview() {
        if (confirm('Submit this course for administrator review? You can keep editing while it is under review.')) {
            router.post(route('instructor.courses.submit-review', course.slug));
        }
    }

    function destroy() {
        if (confirm('Delete this course permanently? This removes all its modules, lessons, and the quiz. This cannot be undone.')) {
            router.delete(route('instructor.courses.destroy', course.slug));
        }
    }

    return (
        <StaffLayout title="Course Settings" eyebrow="Instructor Console" nav={buildInstructorNav()}>
            <Head title="Course Settings" />

            <CourseBuilderTabs course={{ title: course.title, slug: course.slug, status: course.status }} active="settings" />

            {flash?.success && <div className="mb-4 rounded-md bg-success-light px-4 py-3 text-sm text-success">{flash.success}</div>}
            {flash?.error && <div className="mb-4 rounded-md bg-danger-light px-4 py-3 text-sm text-danger">{flash.error}</div>}

            <form onSubmit={submit} className="card space-y-6 p-6">
                <CourseFormFields data={data} setData={setData} errors={errors} thematicFields={thematicFields} />
                <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                    <button type="submit" disabled={processing} className="btn-primary">Save Settings</button>
                    {course.status === 'draft' && (
                        <button type="button" onClick={submitForReview} className="btn-secondary">
                            Submit for Review
                        </button>
                    )}
                </div>
            </form>

            <div className="card mt-6 border-danger/30 p-6">
                <p className="font-display font-semibold text-danger">Danger Zone</p>
                {canDelete ? (
                    <>
                        <p className="mt-1 text-sm text-muted">Permanently delete this course and everything in it.</p>
                        <button type="button" onClick={destroy} className="mt-3 rounded-md border border-danger px-4 py-2 text-sm font-semibold text-danger hover:bg-danger-light">
                            Delete Course
                        </button>
                    </>
                ) : (
                    <p className="mt-1 text-sm text-muted">
                        This course has enrolled learners, so it can no longer be deleted. Contact an administrator to archive it instead.
                    </p>
                )}
            </div>
        </StaffLayout>
    );
}
