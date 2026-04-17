import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/Button';
import { useExamStore } from '../store/examStore';

import { checkExamPermission } from '../services/sheetsService';

interface NameInputModalProps {
    onClose: () => void;
    onSubmit: () => void;
}

export function NameInputModal({ onClose, onSubmit }: NameInputModalProps) {
    const [name, setName] = useState('');
    const [npm, setNpm] = useState('');
    const [error, setError] = useState('');
    const [isChecking, setIsChecking] = useState(false);
    const { setUserName, setUserNPM } = useExamStore();
    const inputRef = useRef<HTMLInputElement>(null);

    // Force focus heavily on mount
    useEffect(() => {
        // 1. Request Main Process to focus window (Fixes Kiosk mode focus loss)
        if ((window as any).ipcRenderer) {
            (window as any).ipcRenderer.send('app:request-focus');
        }

        const timer = setTimeout(() => {
            // 2. Focus input
            if (inputRef.current) {
                inputRef.current.focus();
                // 3. Selection range (optional, ensures cursor visibility)
                inputRef.current.select();
            }
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim()) {
            setError('Full name is required');
            return;
        }

        if (!npm.trim()) {
            setError('Student ID is required');
            return;
        }


        setUserName(name.trim());
        setUserNPM(npm.trim());

        setIsChecking(true);
        setError('');

        try {
            const permission = await checkExamPermission(npm.trim());

            if (permission.allowed) {
                onSubmit();
            } else {
                setError(permission.reason || 'Sorry, you are not allowed to take the exam.');
            }
        } catch (err) {
            setError('Connection error occurred. Please try again.');
        } finally {
            setIsChecking(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="bg-slate-800 dark:bg-slate-900 rounded-xl shadow-2xl p-8 max-w-md w-full mx-4 border border-slate-700">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-adaptive">Enter Full Name</h2>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-200 transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-adaptive-muted mb-2">
                            Full Name
                        </label>
                        <input
                            ref={inputRef}
                            id="fullName"
                            type="text"
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value);
                                setError('');
                            }}
                            placeholder="Enter your full name"
                            className="w-full px-4 py-3 bg-slate-700 dark:bg-slate-800 border border-slate-600 rounded-lg text-adaptive focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        />
                        {error && (
                            <p className="mt-2 text-sm text-red-400">{error}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="npm" className="block text-sm font-medium text-adaptive-muted mb-2">
                            Student ID
                        </label>
                        <input
                            id="npm"
                            type="text"
                            value={npm}
                            onChange={(e) => {
                                setNpm(e.target.value);
                                setError('');
                            }}
                            placeholder="Enter your Student ID"
                            className="w-full px-4 py-3 bg-slate-700 dark:bg-slate-800 border border-slate-600 rounded-lg text-adaptive focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        />
                    </div>

                    <div className="flex gap-3 justify-end">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="bg-indigo-600 hover:bg-indigo-700"
                            disabled={isChecking}
                        >
                            {isChecking ? 'Checking...' : 'Start Test'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
