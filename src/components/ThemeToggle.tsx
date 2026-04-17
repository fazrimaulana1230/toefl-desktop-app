import { Sun, Moon } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';
import { Button } from './ui/Button';

export function ThemeToggle() {
    const { theme, toggleTheme } = useThemeStore();

    return (
        <Button
            variant="outline"
            size="sm"
            onClick={toggleTheme}
            className="fixed top-4 right-4 z-50 w-10 h-10 p-0 rounded-full"
            aria-label="Toggle theme"
        >
            {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
            ) : (
                <Moon className="w-5 h-5" />
            )}
        </Button>
    );
}
