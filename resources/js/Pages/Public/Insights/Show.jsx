import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatDate } from '@/lib/format';

export default function InsightsShow({ post }) {
    return (
        <PublicLayout>
            <Head title={post.title} />

            <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
                {post.category && <span className="qualification-label">{post.category}</span>}
                <h1 className="mt-2 font-display text-3xl font-bold text-text">{post.title}</h1>
                <p className="mt-2 text-sm text-muted">{post.author} &bull; {formatDate(post.published_at)}</p>

                <div className="mt-8 whitespace-pre-line text-sm leading-relaxed text-text/90">
                    {post.body}
                </div>
            </article>
        </PublicLayout>
    );
}
