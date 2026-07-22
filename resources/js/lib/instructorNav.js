export function buildInstructorNav() {
    return [
        { label: 'Dashboard', href: route('instructor.dashboard'), match: 'instructor.dashboard' },
        { label: 'My Courses', href: route('instructor.courses.index'), match: 'instructor.courses.*' },
        { label: 'Mentorship & Consulting', href: route('instructor.appointments.index'), match: 'instructor.appointments.*' },
    ];
}
