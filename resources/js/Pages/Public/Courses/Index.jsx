import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import CourseCard from '@/Components/Shared/CourseCard';

export default function CoursesIndex({ courses, fields, filters, subscriptionsEnabled, hasActiveSubscription }) {
    const [q, setQ] = useState(filters.q);

    function applyFilters(next) {
        router.get(route('courses.index'), { ...filters, ...next }, { preserveState: true, replace: true });
    }

    function submitSearch(e) {
        e.preventDefault();
        applyFilters({ q });
    }

    return (
        <PublicLayout>
            <Head title="Professional Courses" />

            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <p className="qualification-label">Global Accreditation Standards</p>
                <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h1 className="font-display text-3xl font-bold text-text">Professional Certificate Portfolio</h1>
                        <p className="mt-2 max-w-xl text-sm text-muted">
                            Explore our rigorous curriculum of internationally recognised professional qualifications.
                        </p>
                    </div>
                    <form onSubmit={submitSearch} className="flex w-full max-w-sm gap-2">
                        <input
                            type="text"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Search by certificate title..."
                            className="w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                        />
                        <button type="submit" className="btn-primary shrink-0">Search</button>
                    </form>
                </div>

                {subscriptionsEnabled && !hasActiveSubscription && (
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-primary-light px-5 py-4">
                        <p className="text-sm text-primary">
                            <span className="font-semibold">Every course, one subscription.</span> Unlock the entire catalogue with a monthly or yearly plan.
                        </p>
                        <Link href={route('subscription.show')} className="btn-primary shrink-0">Subscribe</Link>
                    </div>
                )}

                <div className="mt-10 grid gap-8 lg:grid-cols-4">
                    <aside className="lg:col-span-1">
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Thematic Fields</p>
                        <div className="mt-3 space-y-1">
                            <button
                                onClick={() => applyFilters({ field: '' })}
                                className={`block w-full rounded-md px-3 py-2 text-left text-sm ${!filters.field ? 'bg-primary text-white' : 'text-text/80 hover:bg-bg'}`}
                            >
                                All Disciplines
                            </button>
                            {fields.map((field) => (
                                <button
                                    key={field.id}
                                    onClick={() => applyFilters({ field: field.slug })}
                                    className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm ${
                                        filters.field === field.slug ? 'bg-primary text-white' : 'text-text/80 hover:bg-bg'
                                    }`}
                                >
                                    <span>{field.name}</span>
                                    <span className="text-xs opacity-70">{field.courses_count}</span>
                                </button>
                            ))}
                        </div>

                        <div className="mt-8 card bg-primary p-5 text-white">
                            <p className="text-sm font-semibold">Corporate Solutions</p>
                            <p className="mt-2 text-xs text-white/70">Customised certification paths for global enterprise teams.</p>
                            <Link href={route('enquiries.create', 'corporate_learning')} className="mt-3 inline-block rounded-md bg-white px-4 py-2 text-xs font-semibold text-primary">
                                Enquire Now
                            </Link>
                        </div>
                    </aside>

                    <div className="lg:col-span-3">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted">Showing {courses.total} result{courses.total === 1 ? '' : 's'}</p>
                            <select
                                value={filters.sort}
                                onChange={(e) => applyFilters({ sort: e.target.value })}
                                className="rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                            >
                                <option value="recommended">Recommended</option>
                                <option value="newest">Newest</option>
                                <option value="price_low">Price: Low to High</option>
                                <option value="price_high">Price: High to Low</option>
                            </select>
                        </div>

                        {courses.data.length === 0 ? (
                            <p className="mt-10 text-sm text-muted">
                                No published courses match your search yet. Try clearing filters, or check back soon as
                                more of the 231 qualifications are published.
                            </p>
                        ) : (
                            <div className="mt-6 grid gap-6 sm:grid-cols-2">
                                {courses.data.map((course) => (
                                    <CourseCard key={course.id} course={course} />
                                ))}
                            </div>
                        )}

                        {courses.links.length > 3 && (
                            <div className="mt-8 flex flex-wrap gap-2">
                                {courses.links.map((link, i) => (
                                    <Link
                                        key={i}
                                        href={link.url ?? '#'}
                                        preserveState
                                        className={`rounded-md border border-border px-3 py-1.5 text-sm ${
                                            link.active ? 'bg-primary text-white' : 'text-text/80 hover:bg-bg'
                                        } ${!link.url ? 'pointer-events-none opacity-40' : ''}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
