import { useExamStore } from '../store/examStore';
import { Button } from './ui/Button';
import { Clock } from 'lucide-react';

export function TimeUpModal() {
    const { showTimeUpModal, dismissTimeUpModal } = useExamStore();

    if (!showTimeUpModal) return null;

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-slate-800 dark:bg-slate-900 rounded-xl shadow-2xl p-6 max-w-md w-full mx-4 border border-red-500/50 transform transition-all scale-100 items-center flex flex-col text-center">

                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-6 ring-1 ring-red-500/50 animate-pulse">
                    <Clock className="w-8 h-8 text-red-500" />
                </div>

                <h2 className="text-2xl font-bold text-red-400 mb-2">
                    Time's Up!
                </h2>

                <p className="text-slate-300 mb-8 whitespace-pre-wrap leading-relaxed">
                    The time for this section has expired.<br />
                    Your answers have been auto-saved and you will be redirected to the next page.
                </p>

                <Button
                    onClick={dismissTimeUpModal}
                    className="w-full bg-red-600 hover:bg-red-700 text-white"
                    autoFocus
                >
                    OK, Continue
                </Button>
            </div>
        </div>
    );
}
