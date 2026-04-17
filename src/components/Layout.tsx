import type { ReactNode } from 'react';
import { useThemeStore } from '../store/themeStore';
import { ThemeToggle } from './ThemeToggle';

interface LayoutProps {
    children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
    const { theme } = useThemeStore();

    return (
        <div className={`w-full h-screen ${theme === 'dark'
                ? 'bg-slate-950 text-slate-50'
                : 'bg-slate-50 text-slate-900'
            } font-sans selection:bg-indigo-500/30 transition-colors duration-300`}>
            <ThemeToggle />
            <div className="w-full px-4 py-8 h-full flex flex-col items-center justify-center">
                {children}
            </div>
        </div>
    );
}
