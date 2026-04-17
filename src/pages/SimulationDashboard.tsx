import { useNavigate } from 'react-router-dom';
import { useExamStore } from '../store/examStore';
import { useThemeStore } from '../store/themeStore';
import { Layout } from '../components/Layout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Headphones, BookOpen, PenTool } from 'lucide-react';

export function SimulationDashboard() {
    const navigate = useNavigate();
    const { startSection, completedSections } = useExamStore();
    const { theme } = useThemeStore();
    const isDark = theme === 'dark';

    // Initialize simulation mode on first render if not already in simulation mode
    // Simulation mode is now started explicitly from ModeSelection
    // Removing the useEffect that forces it prevents navigation locking

    const handleStart = (section: 'listening' | 'structure' | 'reading') => {
        startSection(section);
        navigate(`/section/${section}`);
    };

    const handleBackToMenu = () => {
        // Reset state so we don't get redirected back to dashboard
        useExamStore.getState().resetExam();
        navigate('/');
    };

    // In simulation mode, all sections are unlocked unless completed
    const listeningStatus = completedSections.includes('listening') ? 'finished' : 'ready';
    const structureStatus = completedSections.includes('structure') ? 'finished' : 'ready';
    const readingStatus = completedSections.includes('reading') ? 'finished' : 'ready';

    return (
        <Layout>
            <div className="w-full px-12 space-y-8">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
                        TOEFL Simulation Mode
                    </h1>
                    <p className={`text-lg font-medium ${isDark ? 'text-slate-400' : 'text-slate-800'}`}>
                        Practice with 10 questions per section. All sections are unlocked - practice in any order!
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    <SectionCard
                        title="Section 1"
                        subtitle="Listening Comprehension"
                        icon={<Headphones className="w-8 h-8 text-indigo-400" />}
                        duration="10 mins"
                        questions="10 Questions"
                        status={listeningStatus}
                        onStart={() => handleStart('listening')}
                    />

                    <SectionCard
                        title="Section 2"
                        subtitle="Structure & Written Expression"
                        icon={<PenTool className="w-8 h-8 text-purple-400" />}
                        duration="8 mins"
                        questions="10 Questions"
                        status={structureStatus}
                        onStart={() => handleStart('structure')}
                    />

                    <SectionCard
                        title="Section 3"
                        subtitle="Reading Comprehension"
                        icon={<BookOpen className="w-8 h-8 text-emerald-400" />}
                        duration="15 mins"
                        questions="10 Questions"
                        status={readingStatus}
                        onStart={() => handleStart('reading')}
                    />
                </div>

                <div className="flex justify-center mt-12">
                    <Button variant="outline" onClick={handleBackToMenu} className="text-slate-500 hover:text-red-400">
                        Back to Menu
                    </Button>
                </div>
            </div>
        </Layout>
    );
}

function SectionCard({
    title,
    subtitle,
    icon,
    duration,
    questions,
    status,
    onStart
}: {
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    duration: string;
    questions: string;
    status: 'locked' | 'ready' | 'finished';
    onStart: () => void;
}) {
    const { theme } = useThemeStore();
    const isDark = theme === 'dark';

    const isDisabled = status === 'finished';
    const buttonText = status === 'finished' ? 'Finished' : 'Start Section';

    return (
        <Card className={`relative group transition-all duration-300 ${isDisabled
            ? 'opacity-50 grayscale'
            : `cursor-pointer ${isDark
                ? 'hover:border-indigo-500 hover:bg-slate-800/80'
                : 'hover:border-indigo-400 hover:bg-slate-100'
            }`
            }`}>
            <CardHeader>
                <div className={`mb-4 p-3 rounded-full w-fit ${isDark ? 'bg-slate-900/50' : 'bg-slate-200'
                    }`}>
                    {icon}
                </div>
                <CardTitle className="text-xl">{title}</CardTitle>
                <p className={`font-medium ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
                    {subtitle}
                </p>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className={`space-y-2 text-sm ${isDark ? 'text-slate-500' : 'text-slate-700'}`}>
                    <div className="flex justify-between">
                        <span>Duration</span>
                        <span className={isDark ? 'text-slate-300' : 'text-slate-900 font-bold'}>
                            {duration}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span>Questions</span>
                        <span className={isDark ? 'text-slate-300' : 'text-slate-900 font-bold'}>
                            {questions}
                        </span>
                    </div>
                </div>
                <Button
                    className="w-full mt-4"
                    variant={isDisabled ? "secondary" : "primary"}
                    onClick={onStart}
                    disabled={isDisabled}
                >
                    {buttonText}
                </Button>
            </CardContent>
        </Card>
    )
}
