const TONES = {
    neutral: 'bg-primary-light text-primary',
    success: 'bg-success-light text-success',
    warning: 'bg-warning-light text-warning',
    danger: 'bg-danger-light text-danger',
    accent: 'bg-accent-light text-accent',
};

export default function StatusPill({ tone = 'neutral', children }) {
    return <span className={`pill ${TONES[tone] ?? TONES.neutral}`}>{children}</span>;
}
