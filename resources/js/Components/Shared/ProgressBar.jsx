export default function ProgressBar({ percent = 0, className = '' }) {
    return (
        <div className={`h-2 w-full overflow-hidden rounded-full bg-primary-light ${className}`}>
            <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
            />
        </div>
    );
}
