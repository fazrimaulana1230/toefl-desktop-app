
// We need to declare the window.ipcRenderer type since it's exposed in preload
declare global {
    interface Window {
        ipcRenderer: {
            invoke(channel: string, ...args: any[]): Promise<any>;
        };
    }
}

export async function getDeviceId(): Promise<string> {
    try {
        // Invoke the IPC handler defined in electron/main.ts
        const id = await window.ipcRenderer.invoke('app:get-device-id');
        return id;
    } catch (error) {
        console.error('Failed to get device ID from IPC:', error);
        return 'unknown-device-id';
    }
}
