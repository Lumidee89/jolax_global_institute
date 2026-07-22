import { Link } from '@inertiajs/react';
import { formatCurrency } from '@/lib/format';

export default function CourseCard({ course }) {
    return (
        <div className="card flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg">
            <div className="flex h-32 items-center justify-center bg-gradient-to-br from-primary to-primary-dark">
                <span className="font-display text-lg text-white/90">JGLC</span>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="qualification-label">Professional Certificate in</p>
                <Link
                    href={route('courses.show', course.slug)}
                    className="font-display text-lg font-semibold leading-snug text-text hover:text-primary"
                >
                    {course.title.replace('Professional Certificate in ', '')}
                </Link>
                <p className="line-clamp-2 text-sm text-muted">{course.short_description}</p>

                <div className="mt-auto flex items-center justify-between border-t border-border pt-3 text-sm">
                    <span className="text-muted">{course.duration_text}</span>
                    <span className="font-semibold text-primary">
                        {course.fee > 0 ? formatCurrency(course.fee, course.currency) : 'Free'}
                    </span>
                </div>

                <Link href={route('courses.show', course.slug)} className="btn-primary w-full">
                    View Details
                </Link>
            </div>
        </div>
    );
}
