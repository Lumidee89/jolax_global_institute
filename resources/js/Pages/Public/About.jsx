import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

export default function About({ founder }) {
    return (
        <PublicLayout>
            <Head title="About JGLC" />

            <section className="bg-surface">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-dark to-primary" />
                    <div className="flex flex-col justify-center">
                        <p className="qualification-label">Founder &amp; Chief Executive Officer</p>
                        <h1 className="mt-2 font-display text-3xl font-bold text-text">{founder?.name ?? 'Yemi Adebanjo'}</h1>
                        <p className="mt-1 text-sm font-medium text-primary">{founder?.headline}</p>
                        <blockquote className="mt-6 border-l-4 border-accent pl-4 text-lg italic text-text/90">
                            &ldquo;True leadership is not the exercise of power, but the empowerment of others to transcend
                            their own limitations through knowledge and strategic vision.&rdquo;
                        </blockquote>
                        <p className="mt-6 text-sm leading-relaxed text-muted">{founder?.bio}</p>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <p className="qualification-label text-center">Institutional Core</p>
                <h2 className="mt-2 text-center font-display text-3xl font-bold text-text">About the Jolax Global Leadership Centre</h2>
                <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted">
                    JGLC is more than an educational provider; it is an accreditation ecosystem designed to validate
                    professional excellence on a global scale.
                </p>

                <div className="mt-12 grid gap-6 sm:grid-cols-3">
                    <div className="card p-6">
                        <p className="font-display text-lg font-semibold text-text">Our Vision</p>
                        <p className="mt-2 text-sm text-muted">
                            To be the definitive global benchmark for professional leadership accreditation, fostering a
                            world where expertise is verified, ethical, and universally recognised.
                        </p>
                    </div>
                    <div className="card p-6">
                        <p className="font-display text-lg font-semibold text-text">Our Mission</p>
                        <p className="mt-2 text-sm text-muted">
                            To empower professionals through rigorous, industry-aligned curricula and a robust
                            certification framework that translates knowledge into measurable institutional impact.
                        </p>
                    </div>
                    <div className="card p-6">
                        <p className="font-display text-lg font-semibold text-text">Governance</p>
                        <p className="mt-2 text-sm text-muted">
                            Every certificate issued by JGLC follows a documented academic review and publication
                            workflow, ensuring institutional integrity at every stage.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-primary py-16 text-white">
                <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                    <h2 className="font-display text-3xl font-bold">Lead With Certified Authority</h2>
                    <p className="mx-auto mt-3 max-w-xl text-sm text-white/70">
                        Join a global network of leaders who have validated their expertise through JGLC&rsquo;s
                        professional accreditation.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Link href={route('courses.index')} className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary hover:bg-white/90">
                            Explore Curriculum
                        </Link>
                        <Link href={route('appointments.index', 'consulting')} className="rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
                            Consulting Enquiry
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
