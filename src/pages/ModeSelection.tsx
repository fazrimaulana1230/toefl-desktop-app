import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { ThemeToggle } from '../components/ThemeToggle';
import { NameInputModal } from '../components/NameInputModal';
import { OfflineWarningModal } from '../components/OfflineWarningModal';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useExamStore } from '../store/examStore';

export function ModeSelection() {
    const navigate = useNavigate();
    const [showNameModal, setShowNameModal] = useState(false);
    const { isOnline, hasChecked } = useOnlineStatus();
    const startSimulation = useExamStore(state => state.startSimulation);

    const handleTestMode = () => {
        setShowNameModal(true);
    };

    const handleSimulationMode = () => {
        startSimulation();
        navigate('/simulation');
    };

    const handleNameSubmit = () => {
        setShowNameModal(false);
        navigate('/dashboard');
    };

    // Debug: log online status

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <ThemeToggle />

            {/* Logo Section */}
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
                {/* 
                  PLACEHOLDER LOGO
                  Ganti 'src' dibawah ini dengan path logo Anda. 
                  Save logo file at public/assets/logo.png 
                */}
                <div className="w-24 h-24 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-slate-600 mb-4 overflow-hidden shadow-lg p-2">
                    <img src="./assets/logo.png" alt="Logo Instansi" className="w-full h-full object-contain" />
                </div>
            </div>

            <div className="flex flex-col items-center justify-center min-h-screen p-8 pt-24 pb-24">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold text-adaptive mb-4">TOEFL App</h1>
                    <p className="text-xl text-adaptive-muted">Choose your learning mode</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full mb-12">
                    {/* Test Mode Card */}
                    <Card
                        className="cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-slate-700 dark:border-slate-600 hover:border-indigo-500"
                        onClick={handleTestMode}
                    >
                        <CardContent className="p-10 flex flex-col items-center text-center space-y-6">
                            <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center">
                                <BookOpen className="w-10 h-10 text-white" />
                            </div>
                            <h2 className="text-3xl font-bold text-adaptive">Test</h2>
                            <p className="text-adaptive-muted text-lg">
                                Complete TOEFL practice test with all sections. Track your progress and review results.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Simulation Mode Card */}
                    <Card
                        className="cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-slate-700 dark:border-slate-600 hover:border-green-500"
                        onClick={handleSimulationMode}
                    >
                        <CardContent className="p-10 flex flex-col items-center text-center space-y-6">
                            <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center">
                                <TrendingUp className="w-10 h-10 text-white" />
                            </div>
                            <h2 className="text-3xl font-bold text-adaptive">Simulation</h2>
                            <p className="text-adaptive-muted text-lg">
                                Realistic TOEFL simulation with timer and authentic test conditions.
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="mb-8">
                    <button
                        onClick={() => window.close()}
                        className="px-6 py-2 text-slate-400 hover:text-red-400 hover:bg-white/5 rounded-full transition-all duration-300 font-medium border border-transparent hover:border-red-400/30 text-sm flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-out"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></svg>
                        Exit Application
                    </button>
                </div>

            </div>

            {/* Footer */}
            <div className="absolute bottom-6 left-0 right-0 text-center space-y-1">
                <p className="text-indigo-400/80 text-xs font-bold tracking-wider">PUSKOM ITBA DIAN CIPTA CENDIKIA</p>
            </div>

            {showNameModal && (
                <NameInputModal
                    onClose={() => setShowNameModal(false)}
                    onSubmit={handleNameSubmit}
                />
            )}

            {/* Offline Warning Modal - Blocking */}
            <OfflineWarningModal
                isOpen={hasChecked && !isOnline}
                message="This application requires internet connection to submit results to Google Sheets. Please ensure you are connected to the internet before proceeding."
            />
        </div>
    );
}
