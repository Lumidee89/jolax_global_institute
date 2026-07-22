import { Head, useForm } from '@inertiajs/react';
import StaffLayout from '@/Layouts/StaffLayout';
import CourseFormFields from '@/Components/Shared/CourseFormFields';
import { buildInstructorNav } from '@/lib/instructorNav';

export default function InstructorCourseCreate({ thematicFields }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        short_description: '',
        overview: '',
        learning_outcomes: '',
        intended_participants: '',
        thematic_field_id: null,
        duration_text: '',
        expected_hours: null,
        delivery_mode: 'self_paced',
        progression_mode: 'sequential',
        access_period_type: 'lifetime',
        access_period_days: null,
        fee: 0,
    });

    function submit(e) {
        e.preventDefault();
        post(route('instructor.courses.store'));
    }

    return (
        <StaffLayout title="New Course" eyebrow="Instructor Console" nav={buildInstructorNav()}>
            <Head title="New Course" />

            <form onSubmit={submit} className="card mx-auto max-w-3xl space-y-6 p-6">
                <p className="text-sm text-muted">
                    Create the course shell first — you&rsquo;ll add modules, lessons, and the final quiz next.
                    The course starts as a draft and stays invisible to learners until an administrator publishes it.
                </p>
                <CourseFormFields data={data} setData={setData} errors={errors} thematicFields={thematicFields} />
                <button type="submit" disabled={processing} className="btn-primary">
                    Create Course &amp; Continue
                </button>
            </form>
        </StaffLayout>
    );
}
