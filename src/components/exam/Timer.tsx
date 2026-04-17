import { useEffect } from 'react';
import { useExamStore } from '../../store/examStore';
import { Clock } from 'lucide-react';
import { cn } from '../../lib/utils';

export function ExamTimer() {
    const { timeRemaining, tickInfo, currentSection } = useExamStore();

    useEffect(() => {
        const timer = setInterval(() => {
            tickInfo();
        }, 1000);
        return () => clearInterval(timer);
    }, [tickInfo]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const isUrgent = timeRemaining < 300; // Last 5 mins

    if (currentSection === 'dashboard' || currentSection === 'result') return null;

    return (
        <div className={cn(
            "fixed top-4 right-4 px-4 py-2 rounded-lg font-mono text-xl font-bold flex items-center gap-2 shadow-lg z-50",
            isUrgent ? "bg-red-500/90 text-white animate-pulse" : "bg-slate-800/90 text-indigo-100 border border-slate-700"
        )}>
            <Clock className="w-5 h-5" />
            {formatTime(timeRemaining)}
        </div>
    );
}
