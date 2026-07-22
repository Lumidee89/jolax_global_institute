const ACCENTS = {
    primary: 'text-primary',
    accent: 'text-accent',
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-danger',
};

export default function StatTile({ label, value, hint, accent = 'primary' }) {
    return (
        <div className="card p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
            <p className={`mt-2 text-3xl font-bold ${ACCENTS[accent] ?? ACCENTS.primary}`}>{value}</p>
            {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
        </div>
    );
}
