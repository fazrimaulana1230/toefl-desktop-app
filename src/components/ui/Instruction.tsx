import { cn } from "../../lib/utils";

interface InstructionTextProps {
    children: React.ReactNode;
    className?: string;
}

export function InstructionText({ children, className }: InstructionTextProps) {
    return (
        <div className={cn("bg-indigo-900/30 border-l-4 border-indigo-500 p-4 mb-6 rounded-r", className)}>
            <p className="text-indigo-200 text-lg font-medium">
                {children}
            </p>
        </div>
    );
}
