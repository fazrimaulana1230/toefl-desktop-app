import { useState, useEffect, useRef } from 'react';
import { useExamStore } from '../store/examStore';
import { Layout } from '../components/Layout';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { ExamTimer } from '../components/exam/Timer';
import { cn } from '../lib/utils';
import { InstructionText } from '../components/ui/Instruction';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { CameraPreview } from '../components/CameraPreview';
import { ScreenshotManager } from '../services/screenshotManager';

export function StructureSection() {
    const { answers, submitAnswer, exam, examMode } = useExamStore();
    const [currentIndex, setCurrentIndex] = useState(0);
    const screenshotManager = useRef(new ScreenshotManager());

    const sectionData = exam.sections.structure;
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

                // Start screenshot capture (25 minutes for structure)
                screenshotManager.current.startCapture(
                    'structure',
                    25,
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
            {/* Camera preview for exam mode */}
            {examMode === 'exam' && <CameraPreview />}

            <ExamTimer />

            <div className="max-w-4xl mx-auto w-full flex flex-col py-8">
                <InstructionText>
                    {currentIndex < 15
                        ? "Part A: Choose the word or phrase that best completes the sentence."
                        : "Part B: Identify the one underlined word or phrase that must be changed."}
                </InstructionText>

                <Card className="min-h-[400px] flex flex-col">
                    <CardContent className="flex-1 p-8 space-y-8">
                        <div className="flex justify-between items-center border-b border-slate-300 dark:border-slate-700 pb-4">
                            <h2 className="text-xl font-semibold text-adaptive">Question {currentIndex + 1} / {questions.length}</h2>
                            <div className="text-sm text-adaptive-muted">Structure & Written Expression</div>
                        </div>

                        <div className="py-8">
                            <p
                                className="text-2xl font-serif leading-relaxed text-adaptive"
                                dangerouslySetInnerHTML={{ __html: currentQuestion.text }}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {currentQuestion.options.map((opt: string, idx: number) => {
                                const letter = ['A', 'B', 'C', 'D'][idx];
                                const isSelected = answers[currentQuestion.id] === letter;

                                return (
                                    <button
                                        key={letter}
                                        onClick={() => handleAnswer(letter)}
                                        className={cn(
                                            "p-4 rounded-lg border text-left transition-all flex items-center",
                                            isSelected
                                                ? "border-indigo-500 bg-indigo-500/10 text-indigo-100 ring-1 ring-indigo-500"
                                                : "border-slate-700 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:border-slate-500"
                                        )}
                                    >
                                        <div className={cn(
                                            "w-8 h-8 rounded-full flex items-center justify-center mr-3 font-bold text-sm",
                                            isSelected ? "bg-indigo-500 text-white" : "bg-slate-700 text-slate-400"
                                        )}>
                                            {letter}
                                        </div>
                                        <span className="text-lg">{opt}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </CardContent>

                    <div className="p-6 border-t border-slate-700 flex justify-between bg-slate-900/30">
                        <Button
                            variant="outline"
                            onClick={() => handleNav('prev')}
                            disabled={currentIndex === 0}
                        >
                            Previous
                        </Button>

                        {!isLastQuestion && (
                            <Button
                                onClick={() => handleNav('next')}
                            >
                                Next Question
                            </Button>
                        )}

                        {isLastQuestion && (
                            <Button
                                onClick={handleFinishSection}
                                className="bg-green-600 hover:bg-green-700 text-white"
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
