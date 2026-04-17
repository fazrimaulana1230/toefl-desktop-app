import { useState } from 'react';
import { AlertCircle, WifiOff, RefreshCw } from 'lucide-react';
import { Button } from './ui/Button';

// onClose is optional - if not provided, modal is blocking (no close button)
interface OfflineWarningModalProps {
    isOpen: boolean;
    onClose?: () => void;
    onRetry?: () => Promise<void>; // Retry callback
    message?: string;
}

export function OfflineWarningModal({ isOpen, onClose, onRetry, message }: OfflineWarningModalProps) {
    const [isRetrying, setIsRetrying] = useState(false);

    if (!isOpen) return null;

    const handleRetry = async () => {
        if (!onRetry) return;

        setIsRetrying(true);
        try {
            await onRetry();
        } finally {
            setIsRetrying(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="bg-slate-800 dark:bg-slate-900 rounded-xl shadow-2xl p-8 max-w-md w-full mx-4 border border-red-500/30">
                <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-red-500/20 rounded-full">
                            <WifiOff className="w-6 h-6 text-red-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-adaptive">Tidak Ada Koneksi Internet</h2>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-start gap-3 bg-red-500/10 p-4 rounded-lg border border-red-500/20">
                        <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-adaptive-muted text-sm">
                                {message || 'Hasil ujian tidak dapat dikirim ke Google Sheets karena tidak ada koneksi internet.'}
                            </p>
                        </div>
                    </div>

                    <div className="bg-slate-700/50 p-4 rounded-lg">
                        <p className="text-sm text-adaptive-muted mb-2">
                            <strong className="text-adaptive">Catatan:</strong>
                        </p>
                        <ul className="text-sm text-adaptive-muted space-y-1 list-disc list-inside">
                            <li>Hasil ujian Anda tetap tersimpan di aplikasi ini</li>
                            <li>Pastikan terhubung ke internet untuk mengirim hasil</li>
                            <li>Klik "Try Again" setelah internet tersambung</li>
                        </ul>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                    {onRetry && (
                        <Button
                            onClick={handleRetry}
                            disabled={isRetrying}
                            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 gap-2"
                        >
                            <RefreshCw className={`w-4 h-4 ${isRetrying ? 'animate-spin' : ''}`} />
                            {isRetrying ? 'Mencoba...' : 'Try Again'}
                        </Button>
                    )}
                    {onClose && !onRetry && (
                        <Button
                            onClick={onClose}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            Mengerti
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
