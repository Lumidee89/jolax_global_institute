export function buildAdminNav(roles = []) {
    const has = (...names) => names.some((n) => roles.includes(n));
    const academic = has('Super Administrator', 'Academic Administrator');

    const items = [
        { label: 'Dashboard', href: route('admin.dashboard'), match: 'admin.dashboard', show: true },
        { label: 'Instructor Console', href: route('instructor.dashboard'), match: 'instructor.*', show: has('Instructor') },
        { label: 'Courses', href: route('admin.courses.index'), match: 'admin.courses.*', show: academic },
        { label: 'Insights', href: route('admin.posts.index'), match: 'admin.posts.*', show: academic },
        { label: 'Events', href: route('admin.events.index'), match: 'admin.events.*', show: academic },
        { label: 'Digital Library', href: route('admin.resources.index'), match: 'admin.resources.*', show: academic },
        { label: 'Bookstore', href: route('admin.products.index'), match: 'admin.products.*|admin.product-orders.*', show: academic },
        { label: 'Bookings', href: route('admin.appointments.index'), match: 'admin.appointments.*', show: academic },
        { label: 'Enquiries', href: route('admin.enquiries.index'), match: 'admin.enquiries.*', show: has('Super Administrator', 'Academic Administrator', 'Support Officer') },
        { label: 'Users', href: route('admin.users.index'), match: 'admin.users.*', show: has('Super Administrator') },
        { label: 'Enrolments & Payments', href: route('admin.enrollments.index'), match: 'admin.enrollments.*', show: has('Super Administrator', 'Academic Administrator', 'Finance Officer') },
        { label: 'Subscriptions', href: route('admin.subscriptions.index'), match: 'admin.subscriptions.*', show: has('Super Administrator', 'Academic Administrator', 'Finance Officer') },
        { label: 'Referrals', href: route('admin.referrals.index'), match: 'admin.referrals.*', show: has('Super Administrator', 'Academic Administrator', 'Finance Officer') },
        { label: 'Grading Centre', href: route('admin.grading.index'), match: 'admin.grading.*', show: has('Super Administrator', 'Academic Administrator', 'Assessor') },
        { label: 'Settings', href: route('admin.settings.index'), match: 'admin.settings.*', show: has('Super Administrator') },
    ];

    return items.filter((i) => i.show);
}
