import { useState, useEffect, useRef } from 'react';
import { useExamStore } from '../store/examStore';
import { Layout } from '../components/Layout';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { ExamTimer } from '../components/exam/Timer';
import { cn } from '../lib/utils';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { CameraPreview } from '../components/CameraPreview';
import { ScreenshotManager } from '../services/screenshotManager';

export function ReadingSection() {
    const { answers, submitAnswer, exam, examMode } = useExamStore();
    const [currentIndex, setCurrentIndex] = useState(0);
    const screenshotManager = useRef(new ScreenshotManager());

    const sectionData = exam.sections.reading;
    const questions = sectionData.questions;
    const currentQuestion = questions[currentIndex];

    // Screenshot capture for exam mode
    useEffect(() => {
        if (examMode === 'exam') {
            const videoElement = document.querySelector('video');

            if (videoElement) {
                const { userName, userNPM } = useExamStore.getState();
                const safeName = userName || 'Unknown User';
                const safeNPM = userNPM || 'Unknown NPM';

                // Start screenshot capture (55 minutes for reading)
                screenshotManager.current.startCapture(
                    'reading',
                    55,
                    videoElement as HTMLVideoElement,
                    safeName,
                    safeNPM
                );

            }
        }

        return () => {
            screenshotManager.current.stopCapture();
        };
    }, [examMode]);

    // Find associated passage
    const passage = sectionData.passages.find(p => p.id === currentQuestion.passageId);

    const handleAnswer = (val: string) => {
        submitAnswer(currentQuestion.id, val);
    };

    const handleNav = (dir: 'next' | 'prev') => {
        if (dir === 'next' && currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
        }
        if (dir === 'prev' && currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    const isLastQuestion = currentIndex === questions.length - 1;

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
            {/* Camera preview for exam mode - positioned at bottom-right */}
            {examMode === 'exam' && <CameraPreview position="bottom-right" />}

            <ExamTimer />

            <div className="flex h-[calc(100vh-100px)] gap-6 max-w-[1600px] mx-auto w-full">
                {/* Left Pane: Reading Passage */}
                <Card className="flex-1 overflow-hidden flex flex-col bg-slate-800/50 border-slate-700">
                    <div className="p-6 border-b border-slate-700 bg-slate-900/50">
                        <h2 className="text-xl font-bold text-adaptive">
                            {passage?.title || "Reading Passage"}
                        </h2>
                    </div>
                    <CardContent className="flex-1 overflow-y-auto p-8 prose prose-invert-slate max-w-none text-lg leading-relaxed dark:prose-invert">
                        {passage?.content.map((para, idx) => (
                            <p key={idx} className="mb-4 text-adaptive-muted">
                                {para}
                            </p>
                        ))}
                    </CardContent>
                </Card>

                {/* Right Pane: Question */}
                <div className="w-[500px] flex flex-col space-y-4">
                    <Card className="flex flex-col">
                        <CardContent className="p-4 space-y-3">
                            <div className="flex justify-between items-center text-adaptive-muted text-sm">
                                <span>Question {currentIndex + 1} of {questions.length}</span>
                                <span>Reading Comprehension</span>
                            </div>

                            <div className="font-medium text-xl text-adaptive bg-transparent">
                                {currentQuestion.text}
                            </div>

                            <div className="space-y-2">
                                {currentQuestion.options.map((opt: string, idx: number) => {
                                    const letter = ['A', 'B', 'C', 'D'][idx];
                                    const isSelected = answers[currentQuestion.id] === letter;
                                    return (
                                        <button
                                            key={letter}
                                            onClick={() => handleAnswer(letter)}
                                            className={cn(
                                                "w-full p-3 rounded-lg border text-left transition-all text-sm",
                                                isSelected
                                                    ? "border-indigo-500 bg-indigo-500/10 text-indigo-100 ring-1 ring-indigo-500"
                                                    : "border-slate-700 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:border-slate-500"
                                            )}
                                        >
                                            <span className="font-bold mr-2 text-slate-500">{letter}.</span>
                                            {opt}
                                        </button>
                                    );
                                })}
                            </div>
                        </CardContent>

                        <div className="p-3 border-t border-slate-700 flex justify-between bg-slate-900/30">
                            <Button
                                variant="outline" size="sm"
                                onClick={() => handleNav('prev')}
                                disabled={currentIndex === 0}
                            >
                                Previous
                            </Button>

                            {!isLastQuestion && (
                                <Button
                                    size="sm"
                                    onClick={() => handleNav('next')}
                                >
                                    Next
                                </Button>
                            )}

                            {isLastQuestion && (
                                <Button
                                    size="sm"
                                    onClick={handleFinishSection}
                                    className="bg-green-600 hover:bg-green-700 text-white"
                                >
                                    Finish Section
                                </Button>
                            )}
                        </div>
                    </Card>

                    {/* Question Navigator */}
                    <Card>
                        <CardContent className="p-4">
                            <h3 className="text-lg font-medium text-adaptive mb-3">Question Navigator</h3>
                            <div className="max-h-[88px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
                                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                                    {questions.map((_, idx) => {
                                        const qNum = idx + 1;
                                        const isCurrent = currentIndex === idx;
                                        const isAnswered = !!answers[questions[idx].id];

                                        return (
                                            <button
                                                key={idx}
                                                onClick={() => setCurrentIndex(idx)}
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
