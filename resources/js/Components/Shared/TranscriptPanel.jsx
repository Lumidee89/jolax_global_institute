import { useEffect, useMemo, useRef, useState } from 'react';
import { formatDuration } from '@/lib/format';

export default function TranscriptPanel({ segments = [], currentTime = 0, onSeek }) {
    const [query, setQuery] = useState('');
    const activeRef = useRef(null);
    const containerRef = useRef(null);

    const activeIndex = useMemo(() => {
        return segments.findIndex((s) => currentTime >= s.start && currentTime < s.end);
    }, [segments, currentTime]);

    useEffect(() => {
        activeRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }, [activeIndex]);

    const visible = query.trim()
        ? segments.filter((s) => s.text.toLowerCase().includes(query.trim().toLowerCase()))
        : segments;

    return (
        <div className="card flex h-full flex-col">
            <div className="border-b border-border p-4">
                <div className="relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                    </svg>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search this transcript..."
                        className="w-full rounded-md border-border py-2 pl-9 text-sm focus:border-primary focus:ring-primary"
                    />
                </div>
            </div>

            <div ref={containerRef} className="flex-1 space-y-1 overflow-y-auto p-4" style={{ maxHeight: 420 }}>
                {visible.length === 0 && <p className="text-sm text-muted">No matching transcript lines.</p>}
                {visible.map((segment, i) => {
                    const originalIndex = segments.indexOf(segment);
                    const isActive = originalIndex === activeIndex;
                    return (
                        <button
                            key={`${segment.start}-${i}`}
                            ref={isActive ? activeRef : null}
                            onClick={() => onSeek?.(segment.start)}
                            className={`block w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                                isActive ? 'bg-primary-light text-primary' : 'text-text/80 hover:bg-bg'
                            }`}
                        >
                            <span className="mr-2 font-mono text-xs text-muted">{formatDuration(segment.start)}</span>
                            {segment.speaker && <span className="mr-1 font-semibold">{segment.speaker}:</span>}
                            {segment.text}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
