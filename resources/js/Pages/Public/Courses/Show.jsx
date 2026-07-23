import { Head, Link, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatCurrency, formatDuration } from '@/lib/format';

export default function CourseShow({ course, isEnrolled, subscriptionsEnabled }) {
    const { auth } = usePage().props;

    const enrolHref = !auth.user
        ? route('register')
        : isEnrolled
            ? route('learning.index')
            : route('checkout.show', course.slug);

    const enrolLabel = !auth.user ? 'Sign Up to Enrol' : isEnrolled ? 'Go to My Learning' : 'Enrol Now';

    return (
        <PublicLayout>
            <Head title={course.title} />

            <section className="border-b border-border bg-surface">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
                    <div className="lg:col-span-2">
                        <p className="qualification-label">Professional Certificate</p>
                        <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-text sm:text-4xl">
                            {course.title.replace('Professional Certificate in ', '')}
                        </h1>
                        <p className="mt-4 max-w-2xl text-base text-muted">{course.short_description}</p>

                        <div className="mt-6 flex flex-wrap gap-6 border-t border-border pt-6 text-sm">
                            <div>
                                <p className="text-xs uppercase text-muted">Duration</p>
                                <p className="font-semibold text-text">{course.duration_text}</p>
                            </div>
                            <div>
                                <p className="text-xs uppercase text-muted">Accreditation</p>
                                <p className="font-semibold text-text">Global Excellence</p>
                            </div>
                            <div>
                                <p className="text-xs uppercase text-muted">Fee</p>
                                <p className="font-semibold text-text">{formatCurrency(course.fee, course.currency)}</p>
                            </div>
                        </div>
                    </div>

                    <div className="card p-6">
                        <div className="aspect-video rounded-lg bg-gradient-to-br from-primary to-primary-dark" />
                        <p className="mt-4 text-xs uppercase text-muted">Course Instructor</p>
                        <p className="font-display font-semibold text-text">{course.instructor?.name}</p>
                        <p className="text-xs text-muted">{course.instructor?.headline}</p>
                        <Link href={enrolHref} className="btn-primary mt-5 w-full">
                            {enrolLabel}
                        </Link>
                        {subscriptionsEnabled && !isEnrolled && course.fee > 0 && (
                            <p className="mt-3 text-center text-xs text-muted">
                                Or get this and every other course with a{' '}
                                <Link href={route('subscription.show')} className="font-semibold text-primary hover:underline">
                                    subscription
                                </Link>.
                            </p>
                        )}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <h2 className="font-display text-2xl font-bold text-text">Curriculum Overview &amp; Learning Architecture</h2>
                        {course.overview && <p className="mt-4 text-sm leading-relaxed text-muted">{course.overview}</p>}

                        {course.learning_outcomes?.length > 0 && (
                            <div className="card mt-8 p-6">
                                <p className="font-display font-semibold text-text">Learning Outcomes</p>
                                <ul className="mt-3 space-y-2">
                                    {course.learning_outcomes.map((outcome, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-text/90">
                                            <svg className="mt-0.5 shrink-0 text-success" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                            {outcome}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="mt-8 space-y-4">
                            {course.modules.map((module, i) => (
                                <div key={i} className="card p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">Module {String(i + 1).padStart(2, '0')}</p>
                                    <p className="mt-1 font-display font-semibold text-text">{module.title}</p>
                                    {module.description && <p className="mt-1 text-sm text-muted">{module.description}</p>}
                                    <ul className="mt-3 space-y-1 text-sm text-text/80">
                                        {module.lessons.map((lesson, li) => (
                                            <li key={li} className="flex items-center justify-between border-t border-border py-1.5 first:border-t-0">
                                                <span>{lesson.title}</span>
                                                {lesson.duration_seconds && (
                                                    <span className="text-xs text-muted">{formatDuration(lesson.duration_seconds)}</span>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="card p-6">
                            <p className="font-display font-semibold text-text">Who This Is For</p>
                            <p className="mt-2 text-sm text-muted">{course.intended_participants}</p>
                        </div>
                        <div className="card mt-6 bg-primary-light p-6">
                            <p className="font-display font-semibold text-primary">Credential Integrity &amp; Verification</p>
                            <p className="mt-2 text-sm text-primary/80">
                                Every certificate issued by JGLC carries a unique verification code, checkable instantly
                                by employers and partner institutions.
                            </p>
                            <Link href={route('verify.form')} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                                Verify a Certificate &rarr;
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-14 rounded-2xl bg-primary p-10 text-center text-white">
                    <h2 className="font-display text-2xl font-bold">Ready to Lead with Responsibility?</h2>
                    <p className="mx-auto mt-2 max-w-xl text-sm text-white/70">
                        Join a global network of leaders committed to transforming organisational culture through
                        integrity.
                    </p>
                    <Link href={enrolHref} className="mt-6 inline-block rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary hover:bg-white/90">
                        {enrolLabel}
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
}
