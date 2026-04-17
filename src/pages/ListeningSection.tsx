import { useState, useEffect, useRef } from 'react';
import { useExamStore } from '../store/examStore';
import { Layout } from '../components/Layout';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { ExamTimer } from '../components/exam/Timer';
import { getAudioMetadataForQuestion } from '../data/listeningQuestionBank';
import { Play, Pause } from 'lucide-react';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { CameraPreview } from '../components/CameraPreview';
import { ScreenshotManager } from '../services/screenshotManager';

export function ListeningSection() {
    const { answers, submitAnswer, exam, examMode } = useExamStore();
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [canReplay, setCanReplay] = useState(true);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const screenshotManager = useRef(new ScreenshotManager());

    const sectionData = exam.sections.listening;
    const questions = sectionData.questions;
    const currentQuestion = questions[currentQuestionIndex];

    // Get audio file for current question
    // Priority: use stored audioFile property (from randomization), fallback to metadata lookup, then default
    const audioPath = currentQuestion.audioFile ||
        getAudioMetadataForQuestion(currentQuestion.originalId || currentQuestion.id)?.filePath ||
        sectionData.audioFile;

    // Handle component unmount cleanup
    useEffect(() => {
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
            // Stop screenshot capture
            screenshotManager.current.stopCapture();
        };
    }, []);

    // Screenshot capture for exam mode
    useEffect(() => {
        if (examMode === 'exam') {
            // Wait for video element to be ready
            const videoElement = document.querySelector('video');

            if (videoElement) {
                const { userName, userNPM } = useExamStore.getState();
                const safeName = userName || 'Unknown User';
                const safeNPM = userNPM || 'Unknown NPM';

                // Start screenshot capture (50 minutes for listening)
                screenshotManager.current.startCapture(
                    'listening',
                    50,
                    videoElement as HTMLVideoElement,
                    safeName,
                    safeNPM
                );

            } else {
                console.warn('[Listening] Video element not found for screenshot capture');
            }
        }

        return () => {
            screenshotManager.current.stopCapture();
        };
    }, [examMode]);

    useEffect(() => {
        let audio = audioRef.current;
        let isNewAudio = false;

        // Check if we need to load a new audio file
        if (!audio || !audio.src.endsWith(audioPath.split('/').pop() || '')) {
            // Cleanup previous if exists
            if (audio) {
                audio.pause();
            }

            // Create new audio
            audio = new Audio(audioPath);
            audioRef.current = audio;
            isNewAudio = true;
        }

        // Event listeners
        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);
        const handleEnded = () => {
            setIsPlaying(false);
            setCanReplay(true);
        };

        // Always attach listeners (because previous effect cleanup removed them)
        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('ended', handleEnded);

        // Handle initial state for new audio or updates
        if (isNewAudio) {
            if (currentQuestion.audioStartTime !== undefined) {
                audio.currentTime = currentQuestion.audioStartTime;
            }
            // Auto-play for new audio
            const playAudio = async () => {
                try {
                    await audio.play();
                    setCanReplay(false);
                } catch (error) {
                    console.error('Failed to auto-play audio:', error);
                }
            };
            playAudio();
        } else {
            // For continuous audio, just sync state
            // If audio is playing, make sure UI reflects that
            if (!audio.paused && !audio.ended) {
                setIsPlaying(true);
            } else {
                setIsPlaying(false);
                // Only allow replay if it ended
                if (audio.ended) setCanReplay(true);
            }
        }

        // Cleanup function
        return () => {
            if (audio) {
                audio.removeEventListener('play', handlePlay);
                audio.removeEventListener('pause', handlePause);
                audio.removeEventListener('ended', handleEnded);
            }
            // Note: We don't pause/null the audio here to allow it to persist
        };
    }, [currentQuestionIndex, audioPath]); // Re-run if index or path changes

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setCanReplay(true);
        }
    };

    const handleAnswer = (val: string) => {
        submitAnswer(currentQuestion.id, val);
    };

    const handlePlayPause = async () => {
        if (!audioRef.current) return;

        try {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                await audioRef.current.play();
                setCanReplay(false);
            }
        } catch (error) {
            console.error('Error controlling audio:', error);
        }
    };

    const [showConfirm, setShowConfirm] = useState(false);
    const [confirmMessage, setConfirmMessage] = useState('');

    const handleFinishSection = () => {
        const unansweredQuestions = questions
            .map((q, idx) => ({ id: q.id, num: idx + 1 }))
            .filter(q => !answers[q.id]);

        if (unansweredQuestions.length > 0) {
            const unansweredNums = unansweredQuestions.map(q => q.num).join(', ');
            setConfirmMessage(`You have ${unansweredQuestions.length} unanswered questions: ${unansweredNums}\n\nAre you sure you want to finish this section?`);
            setShowConfirm(true);
            return;
        }

        useExamStore.getState().forceFinishSection();
    };

    const confirmFinish = () => {
        setShowConfirm(false);
        useExamStore.getState().forceFinishSection();
    };

    return (
        <Layout>
            {/* Camera preview for exam mode */}
            {examMode === 'exam' && <CameraPreview />}

            <ExamTimer />

            <div className="max-w-3xl mx-auto w-full flex flex-col py-8">
                {/* Progress Bar */}
                <div className="mb-6 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                        className="bg-indigo-500 h-full transition-all duration-300"
                        style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                    />
                </div>

                <Card className="min-h-[400px] flex flex-col">
                    <CardContent className="flex-1 flex flex-col p-8 items-center justify-center space-y-8">

                        <div className="text-center space-y-2">
                            <h2 className="text-2xl font-semibold text-adaptive">Question {currentQuestionIndex + 1} of {questions.length}</h2>
                            <p className="text-adaptive-muted">Listen to the audio and select the best answer.</p>
                        </div>

                        {currentQuestion.text && (
                            <div className="w-full max-w-xl text-center bg-adaptive p-4 rounded-lg border border-slate-300 dark:border-slate-700">
                                <h3 className="text-lg font-medium text-adaptive">{currentQuestion.text}</h3>
                            </div>
                        )}

                        {/* Audio Visualization / Control */}
                        <div className="flex flex-col items-center space-y-4">
                            <button
                                onClick={handlePlayPause}
                                className={`
                                    w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500
                                    ${isPlaying
                                        ? 'bg-indigo-500/20 animate-pulse ring-4 ring-indigo-500/30'
                                        : 'bg-slate-800 hover:bg-slate-700 cursor-pointer'}
                                `}
                                title={isPlaying ? 'Pause audio' : 'Play audio'}
                            >
                                {isPlaying ? (
                                    <Pause className="w-12 h-12 text-indigo-400" />
                                ) : (
                                    <Play className="w-12 h-12 text-slate-400 ml-1" />
                                )}
                            </button>

                            {isPlaying && (
                                <p className="text-indigo-500 dark:text-indigo-300 font-medium animate-pulse">Audio Playing...</p>
                            )}

                            {!isPlaying && canReplay && (
                                <p className="text-slate-400 dark:text-slate-500 text-sm">Click to replay audio</p>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-xl">
                            {currentQuestion.options.map((opt: string, idx: number) => {
                                const letter = ['A', 'B', 'C', 'D'][idx];
                                const isSelected = answers[currentQuestion.id] === letter;

                                return (
                                    <button
                                        key={letter}
                                        onClick={() => handleAnswer(letter)}
                                        className={`
                                            p-4 rounded-lg border text-left transition-all
                                            ${isSelected
                                                ? 'border-indigo-500 bg-indigo-500/10 text-indigo-100 ring-1 ring-indigo-500'
                                                : 'border-slate-700 bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:border-slate-600'}
                                        `}
                                    >
                                        <span className="font-bold mr-2 text-slate-500">{letter}.</span>
                                        {opt}
                                    </button>
                                );
                            })}
                        </div>

                    </CardContent>

                    {/* Navigation - Section 1: No Back Button, only Next */}
                    <div className="p-6 border-t border-slate-700 flex justify-end">
                        {currentQuestionIndex < questions.length - 1 ? (
                            <Button
                                onClick={handleNext}
                                className="w-32"
                            >
                                Next Question
                            </Button>
                        ) : (
                            <Button
                                onClick={handleFinishSection}
                                className="w-32 bg-green-600 hover:bg-green-700"
                            >
                                Finish Section
                            </Button>
                        )}
                    </div>
                </Card>

                {/* Question Navigator */}
                <Card className="mt-6">
                    <CardContent className="p-6">
                        <h3 className="text-lg font-medium text-adaptive mb-4">Question Navigator</h3>
                        <div className="max-h-[88px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
                            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                                {questions.map((_, idx) => {
                                    const qNum = idx + 1;
                                    const isCurrent = currentQuestionIndex === idx;
                                    const isAnswered = !!answers[questions[idx].id];

                                    return (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                setCurrentQuestionIndex(idx);
                                                setCanReplay(true); // Allow replay when jumping
                                            }}
                                            className={`
                                                h-10 rounded-md text-sm font-medium transition-all
                                                ${isCurrent
                                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                                                    : isAnswered
                                                        ? 'bg-green-600/20 text-green-400 border border-green-600/30 hover:bg-green-600/30'
                                                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'}
                                            `}
                                            title={`Go to Question ${qNum}`}
                                        >
                                            {qNum}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <ConfirmationModal
                isOpen={showConfirm}
                title="Finish Section?"
                message={confirmMessage}
                onConfirm={confirmFinish}
                onCancel={() => setShowConfirm(false)}
                confirmLabel="Yes, Finish"
                variant="warning"
            />
        </Layout>
    );
}
