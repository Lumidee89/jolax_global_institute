import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

export default function FacultyShow({ faculty, courses }) {
    return (
        <PublicLayout>
            <Head title={faculty.name} />

            <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid gap-8 sm:grid-cols-3">
                    <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary to-primary-dark" />
                    <div className="sm:col-span-2">
                        <h1 className="font-display text-2xl font-bold text-text">{faculty.name}</h1>
                        <p className="mt-1 text-sm font-medium text-primary">{faculty.headline}</p>
                        {faculty.expertise.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                                {faculty.expertise.map((tag, i) => (
                                    <span key={i} className="pill bg-primary-light text-primary">{tag}</span>
                                ))}
                            </div>
                        )}
                        <p className="mt-4 text-sm leading-relaxed text-muted">{faculty.bio}</p>
                    </div>
                </div>

                {courses.length > 0 && (
                    <div className="mt-12">
                        <p className="font-display text-lg font-semibold text-text">Courses Taught</p>
                        <div className="mt-4 space-y-3">
                            {courses.map((c) => (
                                <Link
                                    key={c.id}
                                    href={route('courses.show', c.slug)}
                                    className="card block p-4 hover:border-primary"
                                >
                                    <p className="qualification-label">Professional Certificate in</p>
                                    <p className="font-medium text-text">{c.title.replace('Professional Certificate in ', '')}</p>
                                    <p className="mt-1 text-sm text-muted">{c.short_description}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
