import * as React from "react"
import { cn } from "../../lib/utils"
import { useThemeStore } from "../../store/themeStore"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
    size?: 'sm' | 'md' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        const { theme } = useThemeStore();
        const isDark = theme === 'dark';

        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50",
                    {
                        // Primary variant
                        'bg-indigo-600 text-white hover:bg-indigo-700': variant === 'primary',

                        // Secondary variant - theme aware
                        'bg-slate-700 text-slate-100 hover:bg-slate-600': variant === 'secondary' && isDark,
                        'bg-slate-300 text-slate-900 hover:bg-slate-400': variant === 'secondary' && !isDark,

                        // Outline variant - theme aware
                        'border-2 border-slate-600 bg-transparent text-slate-300 hover:bg-slate-800': variant === 'outline' && isDark,
                        'border-2 border-slate-400 bg-transparent text-slate-800 hover:bg-slate-100 hover:text-slate-900 font-semibold': variant === 'outline' && !isDark,

                        // Ghost variant - theme aware
                        'hover:bg-slate-800 text-slate-300': variant === 'ghost' && isDark,
                        'hover:bg-slate-200 text-slate-800 hover:text-slate-900': variant === 'ghost' && !isDark,

                        // Destructive variant
                        'bg-red-600 text-white hover:bg-red-700': variant === 'destructive',

                        // Sizes
                        'h-9 px-3 text-sm': size === 'sm',
                        'h-10 px-4 py-2': size === 'md',
                        'h-11 px-8': size === 'lg',
                        'h-10 w-10': size === 'icon',
                    },
                    className
                )}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
