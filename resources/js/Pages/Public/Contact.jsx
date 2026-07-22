import { Head, useForm, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

export default function Contact() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    function submit(e) {
        e.preventDefault();
        post(route('contact.store'), { onSuccess: () => reset() });
    }

    return (
        <PublicLayout>
            <Head title="Contact JGLC" />

            <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
                <h1 className="font-display text-3xl font-bold text-text">Contact Us</h1>
                <p className="mt-2 text-sm text-muted">
                    Questions about a Professional Certificate, accreditation, or an institutional partnership? Send us a
                    message and our team will respond.
                </p>

                {flash?.success && (
                    <div className="mt-6 rounded-md bg-success-light px-4 py-3 text-sm text-success">{flash.success}</div>
                )}

                <form onSubmit={submit} className="card mt-8 space-y-4 p-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="text-sm font-medium text-text">Full Name</label>
                            <input
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                            />
                            {errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}
                        </div>
                        <div>
                            <label className="text-sm font-medium text-text">Email</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                            />
                            {errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}
                        </div>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Subject</label>
                        <input
                            value={data.subject}
                            onChange={(e) => setData('subject', e.target.value)}
                            className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Message</label>
                        <textarea
                            rows={5}
                            value={data.message}
                            onChange={(e) => setData('message', e.target.value)}
                            className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary"
                        />
                        {errors.message && <p className="mt-1 text-xs text-danger">{errors.message}</p>}
                    </div>
                    <button type="submit" disabled={processing} className="btn-primary">
                        Send Message
                    </button>
                </form>
            </section>
        </PublicLayout>
    );
}
