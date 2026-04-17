import { app, BrowserWindow, ipcMain } from 'electron'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
import { machineId } from 'node-machine-id';


// The built directory structure
//
// ├─┬─ dist
// │ └── index.html
// ├─┬─ dist-electron
// │ ├── main.js
// │ └── preload.js
//
process.env.DIST = path.join(__dirname, '../dist')
process.env.VITE_PUBLIC = app.isPackaged
    ? path.join(process.resourcesPath, 'public')
    : path.join(process.env.DIST, '../public')

let win: BrowserWindow | null
// 🚧 Use ['ENV_NAME'] avoid vite:define plugin - Vite@2.x
const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']

function createWindow() {
    win = new BrowserWindow({
        width: 1024,
        height: 768,
        center: true,
        resizable: false, // Lock window size for consistency
        icon: path.join(process.env.VITE_PUBLIC || '', 'electron-vite.svg'),
        webPreferences: {
            preload: path.join(__dirname, 'preload.mjs'),
        },
        // Kiosk Mode Configuration (ENABLED)
        kiosk: true,        // Enforce Kiosk mode
        fullscreen: true,   // Start fullscreen
        autoHideMenuBar: true, // Hide menu bar
        alwaysOnTop: true, // Set to true for strict kiosk mode
    })

    win.removeMenu() // Disable default menu (and Alt key toggle)

    // Test active push message to renderer 
    win.webContents.on('did-finish-load', () => {
        win?.webContents.send('main-process-message', (new Date).toLocaleString())
    })

    // Open DevTools for debugging (DISABLED - use Ctrl+Shift+I to toggle)
    // win.webContents.openDevTools()

    // Add keyboard shortcut for DevTools (Ctrl+Shift+I)
    win.webContents.on('before-input-event', (event, input) => {
        if (input.control && input.shift && input.key.toLowerCase() === 'i') {
            if (win?.webContents.isDevToolsOpened()) {
                win.webContents.closeDevTools()
            } else {
                win?.webContents.openDevTools()
            }
        }
    })

    if (VITE_DEV_SERVER_URL) {
        win.loadURL(VITE_DEV_SERVER_URL)
    } else {
        // Use file:// protocol for production
        const indexPath = path.join(process.env.DIST || '', 'index.html')
        win.loadURL(`file://${indexPath}`)
    }
}

// IPC Handler to force window focus (fixes Kiosk mode focus loss after native dialogs)
ipcMain.on('app:request-focus', () => {
    if (win) {
        if (win.isMinimized()) win.restore()
        win.focus()
    }
})

ipcMain.handle('app:get-device-id', async () => {
    try {
        const id = await machineId();
        return id;
    } catch (error) {
        console.error('Failed to get device ID:', error);
        return 'unknown-device-id';
    }
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})

app.on('activate', () => {
    // On OS X it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow()
    }
})

app.whenReady().then(createWindow)
