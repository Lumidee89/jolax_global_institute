import { Head, Link, useForm } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatCurrency } from '@/lib/format';

function formatCompact(n) {
    if (n >= 1_000_000) {
        const millions = n / 1_000_000;
        return `${Number.isInteger(millions) ? millions : millions.toFixed(1)}M+`;
    }
    if (n >= 1_000) {
        return `${Math.round(n / 1000)}k+`;
    }
    return `${n}+`;
}

const DELIVERY_MODE_LABELS = {
    self_paced: 'Self-Paced',
    cohort: 'Cohort-Based',
    hybrid: 'Hybrid',
};

function StarRow() {
    return (
        <div className="flex gap-0.5 text-accent">
            {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.4 6-5.5-3.2-5.5 3.2 1.4-6-4.6-4.1 6.1-.6L10 1.5z" />
                </svg>
            ))}
        </div>
    );
}

function FeaturedCourseCard({ course }) {
    return (
        <div className="card flex h-full flex-col gap-3 p-5 transition-shadow hover:shadow-lg">
            <p className="qualification-label">Professional Certificate in</p>
            <Link
                href={route('courses.show', course.slug)}
                className="font-display text-lg font-semibold leading-snug text-text hover:text-primary"
            >
                {course.title.replace('Professional Certificate in ', '')}
            </Link>

            <div className="flex items-center gap-1.5 text-sm text-muted">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 3" />
                </svg>
                <span>{course.duration_text}</span>
                {course.delivery_mode && (
                    <>
                        <span>&middot;</span>
                        <span>{DELIVERY_MODE_LABELS[course.delivery_mode] ?? course.delivery_mode}</span>
                    </>
                )}
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
                <span className="pill bg-primary-light text-xs normal-case tracking-normal text-primary">
                    {course.fee > 0 ? formatCurrency(course.fee, course.currency) : 'Free'}
                </span>
                <Link href={route('courses.show', course.slug)} className="btn-primary px-4 py-2 text-xs">
                    Enroll Now
                </Link>
            </div>
        </div>
    );
}

export default function Home({ featuredCourses, stats }) {
    const searchForm = useForm({ q: '' });

    function submitSearch(e) {
        e.preventDefault();
        searchForm.get(route('courses.index'), { data: { q: searchForm.data.q } });
    }

    return (
        <PublicLayout>
            <Head title="Developing Leaders. Strengthening Institutions." />

            {/* Hero */}
            <section className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 lg:px-8">
                <div className="grid items-center gap-14 lg:grid-cols-2">
                    <div>
                        <span className="pill bg-primary-light text-primary">Global Accreditation Leader</span>
                        <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-text sm:text-5xl">
                            Developing Leaders.<br />
                            <span className="text-primary">Strengthening Institutions.</span>
                        </h1>
                        <p className="mt-5 max-w-xl text-base text-muted">
                            The world&rsquo;s premier platform for professional certification. Empowering executives
                            and organizations with {stats.qualifications} rigorous qualifications designed for the
                            modern global landscape.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link href={route('courses.index')} className="btn-primary">
                                Browse Catalogue &rarr;
                            </Link>
                            <Link href={route('enquiries.create', 'corporate_learning')} className="btn-secondary">
                                Institutional Solutions
                            </Link>
                        </div>

                        <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
                            <div>
                                <p className="font-display text-2xl font-bold text-primary">{stats.qualifications}</p>
                                <p className="text-xs text-muted">Qualifications</p>
                            </div>
                            <div>
                                <p className="font-display text-2xl font-bold text-primary">{formatCompact(stats.globalOffices)}</p>
                                <p className="text-xs text-muted">Global Offices</p>
                            </div>
                            <div>
                                <p className="font-display text-2xl font-bold text-primary">{formatCompact(stats.graduates)}</p>
                                <p className="text-xs text-muted">Graduates</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative hidden lg:block">
                        <div className="relative flex aspect-[4/5] flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-primary-dark p-10 text-white shadow-xl">
                            <div
                                className="pointer-events-none absolute inset-0 opacity-20"
                                style={{
                                    backgroundImage:
                                        'radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 60% 70%, white 1px, transparent 1px)',
                                    backgroundSize: '28px 28px',
                                }}
                            />
                            <span className="relative font-display text-5xl font-bold text-white/15">JGLC</span>
                            <div className="relative mt-auto">
                                <p className="text-sm font-semibold text-white/90">Yemi Adebanjo</p>
                                <p className="text-xs text-white/60">Founder &amp; Executive Chairman, JGLC</p>
                            </div>
                        </div>

                        <div className="absolute -right-4 top-8 w-64 rounded-xl bg-surface p-4 shadow-xl">
                            <StarRow />
                            <p className="mt-2 text-xs italic leading-relaxed text-text/90">
                                &ldquo;JGLC didn&rsquo;t just give me a certificate, they gave me a framework for
                                global governance that transformed my ministry.&rdquo;
                            </p>
                            <p className="mt-2 text-xs font-semibold text-primary">
                                Dr. Sarah Chen, Director of Infrastructure
                            </p>
                        </div>

                        <Link
                            href={route('verify.form')}
                            className="absolute -bottom-6 right-8 flex items-center gap-2 rounded-lg bg-surface px-4 py-3 shadow-xl transition-shadow hover:shadow-2xl"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success">
                                <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" />
                                <path d="M9 12l2 2 4-4" />
                            </svg>
                            <span>
                                <span className="block text-[10px] font-semibold uppercase tracking-wide text-muted">Secure</span>
                                <span className="block text-xs font-semibold text-text">Verify Certificate</span>
                            </span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Partners strip */}
            <section className="bg-primary-dark py-8">
                <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
                    <p className="whitespace-nowrap text-xs font-semibold uppercase tracking-widest text-white/60">
                        Global Partners &amp; Accreditors
                    </p>
                    <div className="grid w-full grid-cols-3 gap-4 sm:grid-cols-5 lg:w-auto">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="h-9 w-full rounded-md bg-white/10 sm:w-24" />
                        ))}
                    </div>
                </div>
            </section>

            {/* Curriculum */}
            <section className="border-b border-border bg-surface py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <div>
                            <p className="qualification-label">Curriculum Excellence</p>
                            <h2 className="mt-2 font-display text-3xl font-bold text-text">
                                {stats.qualifications} Professional Qualifications
                            </h2>
                            <p className="mt-2 max-w-xl text-sm text-muted">
                                Our rigorous curriculum is segmented into specialized pathways to ensure mastery.
                                Every certificate represents a global benchmark in leadership and institutional
                                governance.
                            </p>
                        </div>

                        <form onSubmit={submitSearch} className="flex items-center gap-2">
                            <Link
                                href={route('courses.index')}
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-muted hover:text-primary"
                                aria-label="Browse all filters"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M4 6h16M7 12h10M10 18h4" />
                                </svg>
                            </Link>
                            <div className="relative">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                                    <circle cx="11" cy="11" r="7" />
                                    <path d="M21 21l-4-4" />
                                </svg>
                                <input
                                    type="text"
                                    value={searchForm.data.q}
                                    onChange={(e) => searchForm.setData('q', e.target.value)}
                                    placeholder="Search qualifications..."
                                    className="w-64 rounded-md border border-border bg-surface py-2.5 pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                            </div>
                        </form>
                    </div>

                    {featuredCourses.length === 0 ? (
                        <p className="mt-8 text-sm text-muted">New Professional Certificate courses are being published — check back shortly.</p>
                    ) : (
                        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {featuredCourses.map((course) => (
                                <FeaturedCourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    )}

                    <div className="mt-10 text-center">
                        <Link href={route('courses.index')} className="text-sm font-semibold text-primary hover:underline">
                            View Full Catalogue ({stats.qualifications} Courses) &rarr;
                        </Link>
                    </div>
                </div>
            </section>

            {/* Founder */}
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                    <div className="order-2 flex aspect-[4/3] items-center justify-center rounded-2xl bg-gradient-to-br from-primary-light to-primary/10 lg:order-1">
                        <span className="font-display text-4xl font-bold text-primary/30">JGLC</span>
                    </div>
                    <div className="order-1 lg:order-2">
                        <p className="qualification-label">A Message From the Founder</p>
                        <h2 className="mt-2 font-display text-3xl font-bold leading-snug text-text">
                            &ldquo;Leadership is not a title; it is the engine of institutional stability.&rdquo;
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-muted">
                            At JGLC, our mission is born from the realization that strong nations and corporations
                            are built on the foundations of individual excellence. We do not just teach; we certify
                            the future guardians of global stability.
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-muted">
                            With {stats.qualifications} pathways to excellence, we&rsquo;ve created a repository of
                            knowledge that transcends borders, ensuring that every leader we produce is equipped for
                            the complexities of a multi-polar world.
                        </p>
                        <div className="mt-6 flex items-center gap-3">
                            <span className="h-px w-8 bg-border" />
                            <div>
                                <p className="text-sm font-semibold text-text">Yemi Adebanjo</p>
                                <p className="text-xs text-muted">Founder &amp; Executive Chairman, JGLC</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Global Benchmark */}
            <section className="bg-bg py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="font-display text-3xl font-bold text-text">The Global Benchmark</h2>
                        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">
                            Operating across continents, JGLC provides the infrastructure for leadership development
                            at scale.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-5 lg:grid-cols-3">
                        <div className="relative overflow-hidden rounded-2xl bg-primary p-8 text-white lg:col-span-2">
                            <div
                                className="pointer-events-none absolute inset-0 opacity-25"
                                style={{
                                    backgroundImage: 'radial-gradient(circle, white 1.5px, transparent 1.5px)',
                                    backgroundSize: '20px 20px',
                                }}
                            />
                            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">Global Reach</p>
                            <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                                Presence in {stats.globalOffices}+ Strategic Global Markets
                            </h3>
                            <p className="relative mt-3 max-w-md text-sm text-white/70">
                                Our physical offices and digital learning hubs provide localized support for
                                international accreditation standards.
                            </p>
                            <Link
                                href={route('contact')}
                                className="relative mt-6 inline-block rounded-md border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                            >
                                Explore Global Offices
                            </Link>
                        </div>

                        <div className="card flex flex-col justify-center p-8">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-light text-accent">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="8" r="5" />
                                    <path d="M8 13l-1 8 5-3 5 3-1-8" />
                                </svg>
                            </span>
                            <p className="mt-4 font-display text-3xl font-bold text-text">{stats.employabilityRate}%</p>
                            <p className="mt-1 text-sm font-semibold text-text">Employability Acceleration</p>
                            <p className="mt-2 text-xs text-muted">
                                Our graduates report significant career advancement within 6 months of qualification
                                completion.
                            </p>
                        </div>

                        <div className="card flex items-center gap-4 p-8">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                                </svg>
                            </span>
                            <div>
                                <p className="font-display text-2xl font-bold text-text">{formatCompact(stats.activeLearners)}</p>
                                <p className="text-xs text-muted">Active Learners</p>
                            </div>
                        </div>

                        <div className="card flex flex-col justify-between gap-6 p-8 sm:flex-row sm:items-center lg:col-span-2">
                            <div>
                                <p className="font-display text-lg font-bold text-text">Corporate Training Solutions</p>
                                <p className="mt-1 max-w-sm text-sm text-muted">
                                    Custom-built curricula for Fortune 500 companies and national governments.
                                </p>
                                <div className="mt-4 flex gap-3">
                                    {Array.from({ length: 3 }).map((_, i) => (
                                        <div key={i} className="h-8 w-16 rounded-md bg-border" />
                                    ))}
                                </div>
                            </div>
                            <Link href={route('enquiries.create', 'corporate_learning')} className="btn-primary whitespace-nowrap">
                                Partner with JGLC
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
