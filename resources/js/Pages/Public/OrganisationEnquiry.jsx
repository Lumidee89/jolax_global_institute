import { Head, useForm, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

const COPY = {
    corporate_learning: {
        title: 'Corporate Learning',
        description: 'Scale leadership excellence across your entire institution with JGLC’s bespoke enterprise frameworks.',
    },
    consulting: {
        title: 'Organisational Consulting',
        description: 'Request a proposal for organisation-wide advisory engagement with JGLC’s consulting practice.',
    },
};

export default function OrganisationEnquiry({ type }) {
    const { flash } = usePage().props;
    const copy = COPY[type];
    const { data, setData, post, processing, errors, reset } = useForm({
        organisation_name: '',
        industry: '',
        contact_name: '',
        contact_email: '',
        contact_phone: '',
        message: '',
        document: null,
    });

    function submit(e) {
        e.preventDefault();
        post(route('enquiries.store', type), {
            forceFormData: true,
            onSuccess: () => reset(),
        });
    }

    return (
        <PublicLayout>
            <Head title={copy.title} />

            <section className="mx-auto max-w-2xl px-4 py-14 sm:px-6 lg:px-8">
                <p className="qualification-label">Institutional Solutions</p>
                <h1 className="mt-2 font-display text-3xl font-bold text-text">{copy.title}</h1>
                <p className="mt-2 text-sm text-muted">{copy.description}</p>

                {flash?.success && <div className="mt-6 rounded-md bg-success-light px-4 py-3 text-sm text-success">{flash.success}</div>}

                <form onSubmit={submit} className="card mt-6 space-y-4 p-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="text-sm font-medium text-text">Institution Name</label>
                            <input value={data.organisation_name} onChange={(e) => setData('organisation_name', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                            {errors.organisation_name && <p className="mt-1 text-xs text-danger">{errors.organisation_name}</p>}
                        </div>
                        <div>
                            <label className="text-sm font-medium text-text">Industry</label>
                            <input value={data.industry} onChange={(e) => setData('industry', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                        </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="text-sm font-medium text-text">Contact Name</label>
                            <input value={data.contact_name} onChange={(e) => setData('contact_name', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                            {errors.contact_name && <p className="mt-1 text-xs text-danger">{errors.contact_name}</p>}
                        </div>
                        <div>
                            <label className="text-sm font-medium text-text">Contact Email</label>
                            <input type="email" value={data.contact_email} onChange={(e) => setData('contact_email', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                            {errors.contact_email && <p className="mt-1 text-xs text-danger">{errors.contact_email}</p>}
                        </div>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Phone (optional)</label>
                        <input value={data.contact_phone} onChange={(e) => setData('contact_phone', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Describe your organisational challenges and expected outcomes</label>
                        <textarea rows={5} value={data.message} onChange={(e) => setData('message', e.target.value)} className="mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary" />
                        {errors.message && <p className="mt-1 text-xs text-danger">{errors.message}</p>}
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text">Upload RFP or Needs Assessment (optional)</label>
                        <input type="file" onChange={(e) => setData('document', e.target.files[0])} className="mt-1 w-full text-sm" />
                    </div>
                    <button type="submit" disabled={processing} className="btn-primary w-full">Request Bespoke Proposal</button>
                </form>
            </section>
        </PublicLayout>
    );
}
