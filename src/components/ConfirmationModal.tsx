import { X } from 'lucide-react';
import { Button } from './ui/Button';

interface ConfirmationModalProps {
    isOpen: boolean;
    title?: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'danger' | 'warning' | 'info';
}

export function ConfirmationModal({
    isOpen,
    title = "Konfirmasi",
    message,
    onConfirm,
    onCancel,
    confirmLabel = "Yes, Continue",
    cancelLabel = "Cancel",
    variant = 'warning'
}: ConfirmationModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-slate-800 dark:bg-slate-900 rounded-xl shadow-2xl p-6 max-w-md w-full mx-4 border border-slate-700 transform transition-all scale-100">
                <div className="flex justify-between items-start mb-4">
                    <h2 className={`text-xl font-bold ${variant === 'danger' ? 'text-red-400' : 'text-adaptive'}`}>
                        {title}
                    </h2>
                    <button
                        onClick={onCancel}
                        className="text-slate-400 hover:text-slate-200 transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <p className="text-slate-300 mb-8 whitespace-pre-wrap leading-relaxed">
                    {message}
                </p>

                <div className="flex justify-end space-x-3">
                    <Button
                        variant="ghost"
                        onClick={onCancel}
                        className="hover:bg-slate-700"
                    >
                        {cancelLabel}
                    </Button>
                    <Button
                        variant={variant === 'danger' ? 'destructive' : 'primary'}
                        onClick={onConfirm}
                    >
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </div>
    );
}
