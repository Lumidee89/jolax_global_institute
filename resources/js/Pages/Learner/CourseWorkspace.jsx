import { Head, Link, router, usePage } from '@inertiajs/react';
import { useRef, useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import VideoPlayer from '@/Components/Shared/VideoPlayer';
import TranscriptPanel from '@/Components/Shared/TranscriptPanel';
import CurriculumSidebar from '@/Components/Shared/CurriculumSidebar';
import ProgressBar from '@/Components/Shared/ProgressBar';

export default function CourseWorkspace({ course, lesson, transcript, progressByLessonId, enrollmentProgress, lastPosition }) {
    const { flash } = usePage().props;
    const [currentTime, setCurrentTime] = useState(lastPosition ?? 0);
    const [completing, setCompleting] = useState(false);
    const playerRef = useRef(null);

    function markComplete() {
        setCompleting(true);
        router.post(route('learning.lesson.complete', [course.slug, lesson.id]), {}, {
            onFinish: () => setCompleting(false),
        });
    }

    return (
        <AppLayout title={course.title.replace('Professional Certificate in ', '')}>
            <Head title={lesson.title} />

            {flash?.error && <div className="mb-4 rounded-md bg-danger-light px-4 py-3 text-sm text-danger">{flash.error}</div>}
            {flash?.success && <div className="mb-4 rounded-md bg-success-light px-4 py-3 text-sm text-success">{flash.success}</div>}

            <div className="mb-6">
                <ProgressBar percent={enrollmentProgress} />
                <p className="mt-1 text-xs text-muted">{Math.round(enrollmentProgress)}% of course complete</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
                <div>
                    <h2 className="font-display text-xl font-bold text-text">{lesson.title}</h2>
                    {lesson.content && <p className="mt-1 text-sm text-muted">{lesson.content}</p>}

                    <div className="mt-4">
                        <VideoPlayer
                            ref={playerRef}
                            videoUrl={lesson.video_path}
                            durationSeconds={lesson.duration_seconds}
                            initialPosition={lastPosition}
                            onTimeUpdate={setCurrentTime}
                            onComplete={markComplete}
                        />
                    </div>

                    <div className="mt-4 flex justify-end">
                        <button onClick={markComplete} disabled={completing} className="btn-primary">
                            {completing ? 'Saving…' : 'Mark Complete & Continue'}
                        </button>
                    </div>

                    <div className="mt-6" style={{ height: 420 }}>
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

                <div>
                    <CurriculumSidebar
                        course={course}
                        modules={course.modules}
                        activeLessonId={lesson.id}
                        progressByLessonId={progressByLessonId}
                        sequential={course.progression_mode === 'sequential'}
                    />
                    <Link href={route('learning.index')} className="btn-secondary mt-4 w-full">
                        Back to My Learning
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
