import { Head, Link } from '@inertiajs/react';
import { useRef, useState } from 'react';
import StaffLayout from '@/Layouts/StaffLayout';
import VideoPlayer from '@/Components/Shared/VideoPlayer';
import TranscriptPanel from '@/Components/Shared/TranscriptPanel';
import { buildInstructorNav } from '@/lib/instructorNav';

export default function Preview({ course, lesson, transcript }) {
    const [currentTime, setCurrentTime] = useState(0);
    const playerRef = useRef(null);

    return (
        <StaffLayout title="Preview as Learner" eyebrow="Course Editor" nav={buildInstructorNav()}>
            <Head title={`Preview — ${lesson.title}`} />

            <span className="pill bg-accent-light text-accent">Preview Mode — progress is not recorded</span>
            <h2 className="mt-3 font-display text-xl font-bold text-text">{lesson.title}</h2>

            <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_320px]">
                <VideoPlayer
                    ref={playerRef}
                    videoUrl={lesson.video_path}
                    durationSeconds={lesson.duration_seconds}
                    onTimeUpdate={setCurrentTime}
                />
                <div style={{ height: 420 }}>
                    <TranscriptPanel
                        segments={transcript}
                        currentTime={currentTime}
                        onSeek={(t) => {
                            playerRef.current?.seek(t);
                            setCurrentTime(t);
                        }}
                    />
                </div>
            </div>

            <Link href={route('instructor.lessons.edit', [course.slug, lesson.id])} className="btn-secondary mt-6 inline-block">
                Back to Editor
            </Link>
        </StaffLayout>
    );
}
