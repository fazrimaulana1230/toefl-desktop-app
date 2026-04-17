import { useState, useEffect } from 'react';

export function useOnlineStatus() {
    const [isOnline, setIsOnline] = useState(true); // Default true to avoid false positives
    const [hasChecked, setHasChecked] = useState(false);

    // Check actual network connectivity
    const checkOnlineStatus = async () => {
        try {
            // Try to fetch a small resource from a reliable server
            await fetch('https://www.google.com/favicon.ico', {
                method: 'HEAD',
                cache: 'no-cache',
                mode: 'no-cors'
            });
            setIsOnline(true);
            setHasChecked(true);
            return true;
        } catch (error) {
            setIsOnline(false);
            setHasChecked(true);
            return false;
        }
    };

    useEffect(() => {
        // Initial check
        checkOnlineStatus();

        // Listen to browser online/offline events
        function handleOnline() {
            checkOnlineStatus(); // Verify with actual request
        }

        function handleOffline() {
            setIsOnline(false);
        }

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        // Periodic check every 5 seconds
        const interval = setInterval(checkOnlineStatus, 5000);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
            clearInterval(interval);
        };
    }, []);

    return { isOnline, hasChecked };
}
