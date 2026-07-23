const inputClass = 'mt-1 w-full rounded-md border-border text-sm focus:border-primary focus:ring-primary';

export default function CourseFormFields({ data, setData, errors, thematicFields }) {
    return (
        <div className="space-y-5">
            <div>
                <label className="text-sm font-medium text-text">Qualification Title</label>
                <div className="mt-1 flex items-center gap-2">
                    <span className="whitespace-nowrap text-sm text-muted">Professional Certificate in</span>
                    <input
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        placeholder="e.g. Crisis Communications for Executives"
                        className={inputClass.replace('mt-1 ', '')}
                    />
                </div>
                {errors.title && <p className="mt-1 text-xs text-danger">{errors.title}</p>}
            </div>

            <div>
                <label className="text-sm font-medium text-text">Short Description</label>
                <textarea
                    rows={2}
                    value={data.short_description}
                    onChange={(e) => setData('short_description', e.target.value)}
                    placeholder="One or two sentences shown on the catalogue card."
                    className={inputClass}
                />
                {errors.short_description && <p className="mt-1 text-xs text-danger">{errors.short_description}</p>}
            </div>

            <div>
                <label className="text-sm font-medium text-text">Overview</label>
                <textarea
                    rows={4}
                    value={data.overview}
                    onChange={(e) => setData('overview', e.target.value)}
                    placeholder="The full course description shown on the course detail page."
                    className={inputClass}
                />
            </div>

            <div>
                <label className="text-sm font-medium text-text">Learning Outcomes</label>
                <textarea
                    rows={4}
                    value={data.learning_outcomes}
                    onChange={(e) => setData('learning_outcomes', e.target.value)}
                    placeholder={'One outcome per line, e.g.\nApply stakeholder mapping to a live governance case\nDraft a crisis communications framework'}
                    className={inputClass}
                />
                <p className="mt-1 text-xs text-muted">One outcome per line.</p>
            </div>

            <div>
                <label className="text-sm font-medium text-text">Intended Participants</label>
                <textarea
                    rows={2}
                    value={data.intended_participants}
                    onChange={(e) => setData('intended_participants', e.target.value)}
                    placeholder="Who this qualification is designed for."
                    className={inputClass}
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className="text-sm font-medium text-text">Thematic Field</label>
                    <select
                        value={data.thematic_field_id ?? ''}
                        onChange={(e) => setData('thematic_field_id', e.target.value || null)}
                        className={inputClass}
                    >
                        <option value="">Unassigned</option>
                        {thematicFields.map((f) => (
                            <option key={f.id} value={f.id}>{f.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Delivery Mode</label>
                    <select value={data.delivery_mode} onChange={(e) => setData('delivery_mode', e.target.value)} className={inputClass}>
                        <option value="self_paced">Self-Paced</option>
                        <option value="cohort">Cohort-Based</option>
                        <option value="hybrid">Hybrid</option>
                    </select>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className="text-sm font-medium text-text">Duration Text</label>
                    <input
                        value={data.duration_text}
                        onChange={(e) => setData('duration_text', e.target.value)}
                        placeholder="e.g. 6 Weeks &middot; Self-Paced"
                        className={inputClass}
                    />
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Expected Hours</label>
                    <input
                        type="number"
                        min="1"
                        value={data.expected_hours ?? ''}
                        onChange={(e) => setData('expected_hours', e.target.value ? Number(e.target.value) : null)}
                        className={inputClass}
                    />
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className="text-sm font-medium text-text">Lesson Progression</label>
                    <select value={data.progression_mode} onChange={(e) => setData('progression_mode', e.target.value)} className={inputClass}>
                        <option value="sequential">Sequential (locked in order)</option>
                        <option value="open">Open (any order)</option>
                    </select>
                </div>
                <div>
                    <label className="text-sm font-medium text-text">Fee (USD, 0 = free)</label>
                    <input
                        type="number"
                        min="0"
                        value={data.fee}
                        onChange={(e) => setData('fee', Number(e.target.value))}
                        className={inputClass}
                    />
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className="text-sm font-medium text-text">Learner Access</label>
                    <select value={data.access_period_type} onChange={(e) => setData('access_period_type', e.target.value)} className={inputClass}>
                        <option value="lifetime">Lifetime</option>
                        <option value="fixed">Fixed number of days</option>
                    </select>
                </div>
                {data.access_period_type === 'fixed' && (
                    <div>
                        <label className="text-sm font-medium text-text">Access Period (days)</label>
                        <input
                            type="number"
                            min="1"
                            value={data.access_period_days ?? ''}
                            onChange={(e) => setData('access_period_days', e.target.value ? Number(e.target.value) : null)}
                            className={inputClass}
                        />
                        {errors.access_period_days && <p className="mt-1 text-xs text-danger">{errors.access_period_days}</p>}
                    </div>
                )}
            </div>
        </div>
    );
}
