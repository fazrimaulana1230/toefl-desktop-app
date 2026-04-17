import { useEffect } from 'react';
import { useThemeStore } from '../store/themeStore';
import { AlertTriangle, Camera } from 'lucide-react';

interface CameraDisconnectModalProps {
    isOpen: boolean;
    disconnectTime: Date | null;
}

export function CameraDisconnectModal({ isOpen, disconnectTime }: CameraDisconnectModalProps) {
    const { theme } = useThemeStore();
    const isDark = theme === 'dark';

    useEffect(() => {
        // Prevent user from closing via escape key or clicking outside
        const preventClose = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', preventClose);
        }

        return () => {
            document.removeEventListener('keydown', preventClose);
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md">
            <div className={`max-w-lg w-full mx-4 p-8 rounded-2xl shadow-2xl border-2 ${isDark
                    ? 'bg-slate-900 border-red-900'
                    : 'bg-white border-red-600'
                }`}>
                {/* Warning Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center">
                        <AlertTriangle className="w-12 h-12 text-red-500 animate-pulse" />
                    </div>
                </div>

                {/* Title */}
                <h2 className={`text-2xl font-bold text-center mb-4 ${isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                    ⚠️ Camera Disconnected!
                </h2>

                {/* Message */}
                <div className={`text-center space-y-4 mb-6 ${isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                    <p className="text-lg font-medium">
                        Your camera has been disconnected or turned off.
                    </p>

                    <p>
                        Timer ujian telah <span className="font-bold text-yellow-500">paused</span> secara otomatis.
                    </p>

                    {disconnectTime && (
                        <p className="text-sm opacity-75">
                            Disconnected at: {disconnectTime.toLocaleTimeString('id-ID')}
                        </p>
                    )}

                    <div className={`p-4 rounded-lg mt-4 ${isDark ? 'bg-slate-800' : 'bg-slate-100'
                        }`}>
                        <p className="font-semibold mb-2">To continue the exam:</p>
                        <ol className="text-left list-decimal list-inside space-y-1 text-sm">
                            <li>Ensure the camera is connected properly</li>
                            <li>Allow camera access if prompted</li>
                            <li>Wait for the camera to be detected again</li>
                        </ol>
                    </div>

                    <div className="flex items-center justify-center gap-2 mt-6 text-sm">
                        <Camera className="w-4 h-4 text-red-500 animate-pulse" />
                        <span className="font-medium text-red-500">
                            Finding camera...
                        </span>
                    </div>
                </div>

                {/* Info box */}
                <div className={`p-3 rounded-lg text-xs text-center ${isDark
                        ? 'bg-orange-900/30 text-orange-300'
                        : 'bg-orange-100 text-orange-800'
                    }`}>
                    This modal will automatically close when the camera is detected again and the timer will resume.
                </div>
            </div>
        </div>
    );
}
