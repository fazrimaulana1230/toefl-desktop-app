import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExamStore } from '../store/examStore';
import { Layout } from '../components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { calculateSectionScore, calculateTotalScore } from '../utils/scoring';
import { Trophy, Home, XCircle } from 'lucide-react';
import { submitResultToSheets } from '../services/sheetsService';
import { OfflineWarningModal } from '../components/OfflineWarningModal';

export function ResultPage() {
    const navigate = useNavigate();
    const { answers, exam, resetExam, userName, userNPM, resultSubmitted, setResultSubmitted, examMode } = useExamStore();
    const [showOfflineModal, setShowOfflineModal] = useState(false);
    const modeRef = useRef(examMode);

    // Calculate Scores
    // 1. Listening
    const listeningCorrect = exam.sections.listening.questions.reduce((acc, q) => {
        return acc + (answers[q.id] === q.correctAnswer ? 1 : 0);
    }, 0);
    const listeningScore = calculateSectionScore(listeningCorrect, 'listening');

    // 2. Structure
    const structureCorrect = exam.sections.structure.questions.reduce((acc, q) => {
        return acc + (answers[q.id] === q.correctAnswer ? 1 : 0);
    }, 0);
    const structureScore = calculateSectionScore(structureCorrect, 'structure');

    // 3. Reading
    const readingCorrect = exam.sections.reading.questions.reduce((acc, q) => {
        return acc + (answers[q.id] === q.correctAnswer ? 1 : 0);
    }, 0);
    const readingScore = calculateSectionScore(readingCorrect, 'reading');

    const totalScore = calculateTotalScore(listeningScore, structureScore, readingScore);

    // Determine Pass/Fail (threshold: 450)
    const isPassed = totalScore >= 450;
    const status: 'PASSED' | 'FAILED' = isPassed ? 'PASSED' : 'FAILED';

    const handleBackToMenu = () => {
        // Navigate first, then reset state to avoid ExamController redirecting to dashboard
        resetExam();
        navigate('/');
    };

    // Submit result to Google Sheets automatically (prevent duplicates)
    useEffect(() => {
        // Skip if already submitted
        if (resultSubmitted) {
            return;
        }

        // Skip submission if in simulation mode (check REF to avoid issue when resetting exam)
        if (modeRef.current === 'simulation') {
            return;
        }

        const submitResult = async () => {
            const result = {
                timestamp: new Date().toISOString(),
                name: userName || 'Unknown',
                npm: userNPM || '-',
                listeningScore,
                structureScore,
                readingScore,
                totalScore,
                status,
            };

            const response = await submitResultToSheets(result);

            if (response.success) {
                // Only mark as submitted if successful
                setResultSubmitted(true);
            } else {
                // Show offline modal if network error
                if (response.error === 'network') {
                    setShowOfflineModal(true);
                }
                console.error('Submission failed:', response.error);
                // DO NOT set resultSubmitted to true - allow retry
            }
        };

        submitResult();
    }, [resultSubmitted, userName, userNPM, totalScore, listeningScore, structureScore, readingScore, status, setResultSubmitted]);

    // Retry submission handler
    const handleRetrySubmission = async () => {
        const result = {
            timestamp: new Date().toISOString(),
            name: userName || 'Unknown',
            npm: userNPM || '-',
            listeningScore,
            structureScore,
            readingScore,
            totalScore,
            status,
        };

        const response = await submitResultToSheets(result);

        if (response.success) {
            setResultSubmitted(true);
            setShowOfflineModal(false); // Auto-dismiss on success
        } else if (response.error === 'network') {
            // Keep modal open, user can retry again
            console.error('Retry failed - network error');
        }
    };

    return (
        <Layout>
            <div className="max-w-2xl mx-auto w-full flex flex-col items-center justify-center h-full">
                <Card className="w-full bg-slate-900 border-slate-700 shadow-2xl">
                    <CardHeader className="text-center pb-2">
                        <div className={`mx-auto p-4 rounded-full w-fit mb-4 ${isPassed ? 'bg-indigo-500/20' : 'bg-red-500/20'}`}>
                            {isPassed ? (
                                <Trophy className="w-12 h-12 text-yellow-400" />
                            ) : (
                                <XCircle className="w-12 h-12 text-red-400" />
                            )}
                        </div>
                        <div className={`inline-block px-4 py-1 rounded-full text-sm font-bold mb-3 ${isPassed ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                            }`}>
                            {status}
                        </div>
                        <CardTitle className="text-3xl text-slate-100">Test Complete</CardTitle>
                        {userName && (
                            <div className="mt-2">
                                <p className="text-lg text-slate-300 font-medium">{userName}</p>
                                {userNPM && (
                                    <p className="text-sm text-slate-400 font-mono">{userNPM}</p>
                                )}
                            </div>
                        )}
                        <p className="text-slate-400 mt-2">Here is your estimated TOEFL Score</p>
                    </CardHeader>

                    <CardContent className="space-y-8 p-8">
                        <div className="text-center">
                            <span className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-amber-600">
                                {totalScore}
                            </span>
                            <p className="text-slate-500 mt-2 uppercase tracking-wider text-sm">Total Score</p>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                                <div className="text-2xl font-bold text-slate-200">{listeningScore}</div>
                                <div className="text-xs text-slate-500 mt-1">Listening</div>
                            </div>
                            <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                                <div className="text-2xl font-bold text-slate-200">{structureScore}</div>
                                <div className="text-xs text-slate-500 mt-1">Structure</div>
                            </div>
                            <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                                <div className="text-2xl font-bold text-slate-200">{readingScore}</div>
                                <div className="text-xs text-slate-500 mt-1">Reading</div>
                            </div>
                        </div>

                        <div className="pt-4 flex justify-center space-x-4">
                            {examMode === 'simulation' ? (
                                <Button onClick={handleBackToMenu} variant="primary" className="gap-2 bg-indigo-600 hover:bg-indigo-700">
                                    <Home className="w-4 h-4" />
                                    Back to Menu
                                </Button>
                            ) : (
                                <Button onClick={() => window.close()} variant="destructive">
                                    Exit Application
                                </Button>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Offline Warning Modal */}
            <OfflineWarningModal
                isOpen={showOfflineModal}
                onRetry={handleRetrySubmission}
                onClose={() => setShowOfflineModal(false)}
            />
        </Layout>
    );
}
