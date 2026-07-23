export function formatCurrency(amount, currency = 'USD') {
    const value = Number(amount ?? 0);
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
}

export function formatDate(value, options = { year: 'numeric', month: 'long', day: 'numeric' }) {
    if (!value) return '';
    return new Intl.DateTimeFormat('en-US', options).format(new Date(value));
}

export function formatDuration(totalSeconds) {
    const seconds = Math.max(0, Math.floor(totalSeconds ?? 0));
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
}
