import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { formatDuration } from '@/lib/format';

/**
 * Plays a real video file when lesson.video_url is present. Placeholder
 * lessons in this build have no uploaded video, so the player falls back to
 * a simulated timeline ("Demo Mode") driven by a plain interval — this is
 * enough to demonstrate synced-transcript highlighting (PRD §7) without
 * requiring real video assets to be uploaded first.
 */
const VideoPlayer = forwardRef(function VideoPlayer(
    { videoUrl, durationSeconds = 120, initialPosition = 0, onTimeUpdate, onComplete },
    ref,
) {
    const videoElRef = useRef(null);
    const [playing, setPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(initialPosition);
    const [rate, setRate] = useState(1);

    useImperativeHandle(ref, () => ({
        seek(time) {
            if (videoElRef.current) {
                videoElRef.current.currentTime = time;
            }
            setCurrentTime(time);
        },
    }));

    // Demo Mode ticking loop (no real video file uploaded yet).
    useEffect(() => {
        if (videoUrl || !playing) return undefined;

        const id = setInterval(() => {
            setCurrentTime((t) => {
                const next = t + 1 * rate;
                if (next >= durationSeconds) {
                    setPlaying(false);
                    onComplete?.();
                    return durationSeconds;
                }
                onTimeUpdate?.(next);
                return next;
            });
        }, 1000);

        return () => clearInterval(id);
    }, [playing, videoUrl, rate, durationSeconds, onComplete, onTimeUpdate]);

    return (
        <div className="overflow-hidden rounded-xl border border-border bg-black">
            {videoUrl ? (
                <video
                    ref={videoElRef}
                    src={videoUrl}
                    controls
                    className="aspect-video w-full"
                    onTimeUpdate={(e) => {
                        setCurrentTime(e.target.currentTime);
                        onTimeUpdate?.(e.target.currentTime);
                    }}
                    onEnded={() => onComplete?.()}
                />
            ) : (
                <div className="relative flex aspect-video w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-primary-dark to-primary text-white">
                    <span className="pill bg-white/10 text-white">Demo Mode &middot; Placeholder Lesson</span>
                    <button
                        onClick={() => setPlaying((p) => !p)}
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
                        aria-label={playing ? 'Pause' : 'Play'}
                    >
                        {playing ? (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
                        ) : (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                        )}
                    </button>

                    <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-black/40 px-4 py-2 text-xs">
                        <span>{formatDuration(currentTime)} / {formatDuration(durationSeconds)}</span>
                        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
                            <div className="h-full bg-white" style={{ width: `${(currentTime / durationSeconds) * 100}%` }} />
                        </div>
                        <select
                            value={rate}
                            onChange={(e) => setRate(Number(e.target.value))}
                            className="rounded border-0 bg-white/10 text-xs text-white"
                        >
                            <option value={0.75}>0.75x</option>
                            <option value={1}>1x</option>
                            <option value={1.5}>1.5x</option>
                            <option value={2}>2x</option>
                        </select>
                    </div>
                </div>
            )}
        </div>
    );
});

export default VideoPlayer;
