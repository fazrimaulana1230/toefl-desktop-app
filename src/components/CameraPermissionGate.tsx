import { useState, useEffect, useRef } from 'react';
import { useThemeStore } from '../store/themeStore';
import { Camera, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from './ui/Button';

interface CameraPermissionGateProps {
    onGranted: () => void;
}

type PermissionState = 'checking' | 'prompt' | 'granted' | 'denied' | 'error';

export function CameraPermissionGate({ onGranted }: CameraPermissionGateProps) {
    const [permissionState, setPermissionState] = useState<PermissionState>('checking');
    const [errorMessage, setErrorMessage] = useState<string>('');
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const { theme } = useThemeStore();
    const isDark = theme === 'dark';

    useEffect(() => {
        checkPermission();

        return () => {
            // Cleanup stream on unmount
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const checkPermission = async () => {
        try {
            // Check if permission API is available
            if (navigator.permissions && navigator.permissions.query) {
                const result = await navigator.permissions.query({ name: 'camera' as PermissionName });

                if (result.state === 'granted') {
                    // Already granted, try to get stream
                    await requestCamera();
                } else if (result.state === 'denied') {
                    setPermissionState('denied');
                    setErrorMessage('Camera permission was previously denied. Please enable it in browser settings.');
                } else {
                    // Prompt state - show request UI
                    setPermissionState('prompt');
                }
            } else {
                // Permission API not available, show prompt
                setPermissionState('prompt');
            }
        } catch {
            // Fallback to direct request
            setPermissionState('prompt');
        }
    };

    const requestCamera = async () => {

        setPermissionState('checking');

        try {
            // First, enumerate devices to check if any video input device exists
            const devices = await navigator.mediaDevices.enumerateDevices();

            const videoDevices = devices.filter(device => device.kind === 'videoinput');

            // Check if we have any video input devices
            if (videoDevices.length === 0) {
                setPermissionState('error');
                setErrorMessage('No camera detected. You must connect a camera to take the exam.');
                return;
            }

            // Blacklist virtual cameras (OBS, Snap Camera, etc.)
            const VIRTUAL_CAMERA_KEYWORDS = [
                'virtual', 'obs', 'snap', 'manycam', 'xsplit',
                'logitech capture', 'nvidia broadcast', 'droidcam',
                'iriun', 'epoccam', 'camo', 'reincubate'
            ];

            const realVideoDevices = videoDevices.filter(device => {
                const label = (device.label || '').toLowerCase();

                // Check if it's a virtual camera
                const isVirtual = VIRTUAL_CAMERA_KEYWORDS.some(keyword => label.includes(keyword));
                if (isVirtual) {
                    return false;
                }

                return true;
            });

            // Check if we have any real (non-virtual) devices
            if (realVideoDevices.length === 0) {
                setPermissionState('error');
                setErrorMessage('Only virtual cameras detected (e.g., OBS). You must use a true physical camera to take the test.');
                return;
            }

            // Verify the device has a valid deviceId
            const hasRealDevice = realVideoDevices.some(device => {
                return device.deviceId && device.deviceId.length > 0;
            });

            if (!hasRealDevice) {
                setPermissionState('error');
                setErrorMessage('No physical camera detected. Ensure the camera is connected properly.');
                return;
            }

            // Now try to get the stream from a real device
            let stream: MediaStream;

            try {
                // Try wide angle constraints first
                stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        width: { ideal: 1280, min: 640 },
                        height: { ideal: 720, min: 480 },
                        aspectRatio: { ideal: 16 / 9 },
                        facingMode: 'user',
                        // Advanced constraints for wide angle coverage
                        // @ts-ignore - not all browsers/cameras support these
                        zoom: { ideal: 1.0 },
                    },
                    audio: false
                });
            } catch (wideError) {
                // Fallback to basic constraints
                stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        width: { ideal: 640 },
                        height: { ideal: 480 },
                        facingMode: 'user'
                    },
                    audio: false
                });
            }

            // Validate that we actually have a video track
            const videoTracks = stream.getVideoTracks();
            if (videoTracks.length === 0) {
                stream.getTracks().forEach(track => track.stop());
                setPermissionState('error');
                setErrorMessage('No video track available. Ensure the camera is connected properly.');
                return;
            }

            // Check if the video track is actually live
            const videoTrack = videoTracks[0];
            if (videoTrack.readyState !== 'live') {
                stream.getTracks().forEach(track => track.stop());
                setPermissionState('error');
                setErrorMessage('Camera inactive. Ensure its connected and not used by another app.');
                return;
            }

            streamRef.current = stream;

            if (videoRef.current) {
                videoRef.current.srcObject = stream;

                // Wait for video to actually start playing
                try {
                    await new Promise<void>((resolve, reject) => {
                        const video = videoRef.current!;
                        const timeout = setTimeout(() => {
                            reject(new Error('Video timeout'));
                        }, 5000);

                        video.onloadedmetadata = () => {
                            video.play().then(async () => {
                                clearTimeout(timeout);
                                // Additional check: verify video has dimensions
                                if (video.videoWidth > 0 && video.videoHeight > 0) {
                                    // Wait a bit for frames to start coming
                                    await new Promise(r => setTimeout(r, 500));

                                    // Canvas-based frame check to detect if real video content exists
                                    const canvas = document.createElement('canvas');
                                    canvas.width = video.videoWidth;
                                    canvas.height = video.videoHeight;
                                    const ctx = canvas.getContext('2d');

                                    if (ctx) {
                                        ctx.drawImage(video, 0, 0);
                                        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                                        const pixels = imageData.data;

                                        // Check if frame has actual content (not all black/empty or solid color)
                                        let nonBlackPixels = 0;
                                        let uniqueColors = new Set<string>();

                                        // Sample every 100th pixel for performance
                                        for (let i = 0; i < pixels.length; i += 400) {
                                            const r = pixels[i];
                                            const g = pixels[i + 1];
                                            const b = pixels[i + 2];

                                            // Check if pixel is not pure black
                                            if (r > 10 || g > 10 || b > 10) {
                                                nonBlackPixels++;
                                            }

                                            // Track unique colors (simplified to ranges to reduce set size)
                                            const colorKey = `${Math.floor(r / 20)}-${Math.floor(g / 20)}-${Math.floor(b / 20)}`;
                                            uniqueColors.add(colorKey);
                                        }

                                        const sampleCount = Math.floor(pixels.length / 400);
                                        const hasEnoughNonBlack = nonBlackPixels > sampleCount * 0.05;
                                        const hasColorVariety = uniqueColors.size > 5; // Need at least 5 different color ranges

                                        if (!hasEnoughNonBlack || !hasColorVariety) {
                                            reject(new Error('No video content detected'));
                                            return;
                                        }
                                    }

                                    resolve();
                                } else {
                                    reject(new Error('Video has no dimensions'));
                                }
                            }).catch(reject);
                        };

                        video.onerror = () => {
                            clearTimeout(timeout);
                            reject(new Error('Video error'));
                        };
                    });
                } catch (videoError) {
                    stream.getTracks().forEach(track => track.stop());
                    setPermissionState('error');
                    if (videoError instanceof Error && videoError.message === 'No video content detected') {
                        setErrorMessage('Camera producing no video. Ensure the camera is connected properly and working.');
                    } else {
                        setErrorMessage('Failed to show video data. Please verify your camera works.');
                    }
                    return;
                }
            }

            setPermissionState('granted');

            // Give user a moment to see their camera working
            setTimeout(() => {
                // Stop the preview stream (component will create its own)
                if (streamRef.current) {
                    streamRef.current.getTracks().forEach(track => track.stop());
                }
                onGranted();
            }, 1500);

        } catch (err) {
            if (err instanceof Error) {
                if (err.name === 'NotAllowedError') {
                    setPermissionState('denied');
                    setErrorMessage('Camera permission denied. You must allow access to take the exam.');
                } else if (err.name === 'NotFoundError') {
                    setPermissionState('error');
                    setErrorMessage('Camera not found. You must connect one for this exam.');
                } else if (err.name === 'NotReadableError') {
                    setPermissionState('error');
                    setErrorMessage('Kamera sedang digunakan aplikasi lain. Close aplikasi lain dan coba lagi.');
                } else if (err.name === 'OverconstrainedError') {
                    setPermissionState('error');
                    setErrorMessage('Camera constraints not met. Try another camera.');
                } else {
                    setPermissionState('error');
                    setErrorMessage(`Failed accessing camera: ${err.message}`);
                }
            } else {
                setPermissionState('error');
                setErrorMessage('Unknown error occurred accessing camera.');
            }
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className={`max-w-md w-full mx-4 p-6 rounded-2xl shadow-2xl ${isDark ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-slate-200'
                }`}>
                {/* Header */}
                <div className="text-center mb-6">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${permissionState === 'denied' || permissionState === 'error'
                        ? 'bg-red-500/20'
                        : permissionState === 'granted'
                            ? 'bg-green-500/20'
                            : 'bg-indigo-500/20'
                        }`}>
                        {permissionState === 'checking' ? (
                            <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
                        ) : permissionState === 'denied' || permissionState === 'error' ? (
                            <AlertTriangle className="w-8 h-8 text-red-400" />
                        ) : permissionState === 'granted' ? (
                            <CheckCircle className="w-8 h-8 text-green-400" />
                        ) : (
                            <Camera className="w-8 h-8 text-indigo-400" />
                        )}
                    </div>

                    <h2 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'
                        }`}>
                        {permissionState === 'checking' && 'Checking Camera...'}
                        {permissionState === 'prompt' && 'Camera Permission Required'}
                        {permissionState === 'granted' && 'Camera Active!'}
                        {permissionState === 'denied' && 'Camera Permission Denied'}
                        {permissionState === 'error' && 'Camera Error'}
                    </h2>

                    <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {permissionState === 'checking' && 'Please wait a moment...'}
                        {permissionState === 'prompt' &&
                            'To prevent cheating, camera must be enabled. Your face will be monitored throughout the exam.'
                        }
                        {permissionState === 'granted' && 'Camera successfully activated. Redirecting to test...'}
                        {(permissionState === 'denied' || permissionState === 'error') && errorMessage}
                    </p>
                </div>

                {/* Camera Preview (when granted) */}
                {permissionState === 'granted' && (
                    <div className="mb-6 rounded-xl overflow-hidden border-2 border-green-500">
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            muted
                            className="w-full h-40 object-cover transform scale-x-[-1]"
                        />
                    </div>
                )}

                {/* Action Buttons */}
                {permissionState === 'prompt' && (
                    <Button
                        onClick={requestCamera}
                        className="w-full"
                        variant="primary"
                    >
                        <Camera className="w-4 h-4 mr-2" />
                        Enable Camera
                    </Button>
                )}

                {(permissionState === 'denied' || permissionState === 'error') && (
                    <div className="space-y-3">
                        <Button
                            onClick={requestCamera}
                            className="w-full"
                            variant="primary"
                        >
                            Try Again
                        </Button>
                        <p className={`text-xs text-center ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                            If the problem persists, try refreshing the page or restarting the app.
                        </p>
                    </div>
                )}

                {/* Warning note */}
                {permissionState === 'prompt' && (
                    <p className={`mt-4 text-xs text-center ${isDark ? 'text-orange-400' : 'text-orange-600'
                        }`}>
                        ⚠️ You cannot take the exam without enabling the camera
                    </p>
                )}
            </div>
        </div>
    );
}
