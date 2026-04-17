import { useEffect, useRef, useState } from 'react';
import { useThemeStore } from '../store/themeStore';
import { useExamStore } from '../store/examStore';
import { Camera, CameraOff } from 'lucide-react';
import { CameraDisconnectModal } from './CameraDisconnectModal';

interface CameraPreviewProps {
    position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
    size?: 'small' | 'medium' | 'large';
}

const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
};

const sizeClasses = {
    small: 'w-48 h-36',
    medium: 'w-64 h-48',
    large: 'w-80 h-60',
};

export function CameraPreview({
    position = 'top-right',
    size = 'small'
}: CameraPreviewProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isMinimized, setIsMinimized] = useState(false);
    const [isCameraActive, setIsCameraActive] = useState(true);
    const [disconnectTime, setDisconnectTime] = useState<Date | null>(null);
    const { theme } = useThemeStore();
    const { pauseTimer, resumeTimer } = useExamStore();
    const isDark = theme === 'dark';

    const handleCameraDisconnect = () => {
        setIsCameraActive(false);
        setDisconnectTime(new Date());
        pauseTimer();
    };


    const handleCameraReconnect = () => {
        setIsCameraActive(true);
        setDisconnectTime(null);
        resumeTimer();
    };

    useEffect(() => {
        let mounted = true;

        const startCamera = async () => {
            try {
                // Try wide angle constraints first (for cameras that support it)
                let mediaStream: MediaStream | null = null;

                try {
                    mediaStream = await navigator.mediaDevices.getUserMedia({
                        video: {
                            width: { ideal: 1280, min: 640 },
                            height: { ideal: 720, min: 480 },
                            aspectRatio: { ideal: 16 / 9 },
                            facingMode: 'user',
                            // Advanced constraints for wide angle (if supported)
                            // @ts-ignore - not all browsers support these yet
                            zoom: { ideal: 1.0 }, // Zoom out to minimum
                        },
                        audio: false
                    });
                } catch (wideError) {
                    // Fallback to basic constraints if wide angle not supported
                    mediaStream = await navigator.mediaDevices.getUserMedia({
                        video: {
                            width: { ideal: 640 },
                            height: { ideal: 480 },
                            facingMode: 'user'
                        },
                        audio: false
                    });
                }

                if (mounted && mediaStream) {
                    setStream(mediaStream);
                    setError(null); // Clear error on success

                    if (videoRef.current) {
                        videoRef.current.srcObject = mediaStream;
                    }

                    // If reconnecting, notify
                    if (!isCameraActive) {
                        handleCameraReconnect();
                    }
                }
            } catch (err) {
                if (mounted) {
                    if (err instanceof Error) {
                        if (err.name === 'NotAllowedError') {
                            setError('Izin kamera ditolak');
                        } else if (err.name === 'NotFoundError') {
                            setError('Kamera tidak ditemukan');
                        } else {
                            setError('Gagal mengakses kamera');
                        }
                    }

                    // Only trigger disconnect if we're currently active (not already in error state)
                    if (isCameraActive) {
                        handleCameraDisconnect();
                    }
                }
            }
        };

        // Only start camera if we're supposed to be active
        if (isCameraActive) {
            startCamera();
        }

        return () => {
            mounted = false;
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [isCameraActive]); // Re-run when camera status changes for auto-reconnect

    // Monitor video track status
    useEffect(() => {
        if (!stream) return;

        const videoTrack = stream.getVideoTracks()[0];
        if (!videoTrack) return;

        // Track ended event (camera unplugged or disabled)
        const handleTrackEnded = () => {
            handleCameraDisconnect();
        };

        videoTrack.addEventListener('ended', handleTrackEnded);

        return () => {
            videoTrack.removeEventListener('ended', handleTrackEnded);
        };
    }, [stream]);

    // Monitor device changes (camera plugged/unplugged)
    useEffect(() => {
        const handleDeviceChange = async () => {
            try {
                const devices = await navigator.mediaDevices.enumerateDevices();
                const videoDevices = devices.filter(d => d.kind === 'videoinput');

                // Check for real cameras (not virtual)
                const VIRTUAL_KEYWORDS = ['virtual', 'obs', 'snap', 'manycam'];
                const realCameras = videoDevices.filter(d => {
                    const label = (d.label || '').toLowerCase();
                    return !VIRTUAL_KEYWORDS.some(kw => label.includes(kw));
                });

                if (realCameras.length === 0 && isCameraActive) {
                    // No real camera available
                    handleCameraDisconnect();
                } else if (realCameras.length > 0 && !isCameraActive) {
                    // Camera became available, trigger reconnect
                    setIsCameraActive(true); // This will trigger startCamera via dependency
                }
            } catch (err) {
                console.error('[Camera Monitoring] Device enumeration failed:', err);
            }
        };

        navigator.mediaDevices.addEventListener('devicechange', handleDeviceChange);

        return () => {
            navigator.mediaDevices.removeEventListener('devicechange', handleDeviceChange);
        };
    }, [isCameraActive]);

    // Update video element when stream changes
    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    }, [stream]);

    const toggleMinimize = () => {
        setIsMinimized(!isMinimized);
    };

    return (
        <>
            {/* Disconnect Modal */}
            <CameraDisconnectModal isOpen={!isCameraActive} disconnectTime={disconnectTime} />

            <div
                className={`fixed ${positionClasses[position]} z-50 transition-all duration-300`}
            >
                {isMinimized ? (
                    <button
                        onClick={toggleMinimize}
                        className={`p-3 rounded-full shadow-lg ${isDark
                            ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                            : 'bg-white hover:bg-slate-100 text-slate-700'
                            } transition-colors`}
                        title="Tampilkan kamera"
                    >
                        <Camera className="w-5 h-5" />
                    </button>
                ) : (
                    <div
                        className={`${sizeClasses[size]} rounded-xl overflow-hidden shadow-2xl border-2 ${isDark
                            ? 'border-slate-700 bg-slate-900'
                            : 'border-slate-300 bg-slate-100'
                            }`}
                    >
                        {error ? (
                            <div className={`w-full h-full flex flex-col items-center justify-center gap-2 ${isDark ? 'text-red-400' : 'text-red-600'
                                }`}>
                                <CameraOff className="w-8 h-8" />
                                <span className="text-xs text-center px-2">{error}</span>
                            </div>
                        ) : (
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                className="w-full h-full object-cover transform scale-x-[-1]"
                            />
                        )}

                        {/* Minimize button */}
                        <button
                            onClick={toggleMinimize}
                            className={`absolute top-1 right-1 p-1 rounded-full ${isDark
                                ? 'bg-slate-800/80 hover:bg-slate-700 text-slate-300'
                                : 'bg-white/80 hover:bg-slate-100 text-slate-700'
                                } transition-colors`}
                            title="Sembunyikan kamera"
                        >
                            <CameraOff className="w-3 h-3" />
                        </button>

                        {/* Recording indicator */}
                        <div className="absolute bottom-2 left-2 flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                            <span className={`text-xs font-medium ${isDark ? 'text-white' : 'text-slate-900'
                                }`}>
                                REC
                            </span>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
