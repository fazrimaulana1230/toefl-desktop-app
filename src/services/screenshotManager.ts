/**
 * Screenshot Manager
 * Orchestrates screenshot capture and upload during exam sections
 */

import { generateRandomTimestamps, createSchedule, type ScheduleItem } from './screenshotScheduler';
import { captureSnapshot, isVideoReady } from './cameraCapture';
import { uploadToImgBB } from './imgbbUpload';

interface ScreenshotQueueItem {
    blob: Blob;
    filename: string;
}

export class ScreenshotManager {
    private schedule: ScheduleItem[] = [];
    private startTime: number = 0;
    private intervalId?: NodeJS.Timeout;
    private sectionName: string = '';
    private userName: string = '';
    private userNPM: string = '';
    private videoElement: HTMLVideoElement | null = null;

    // Queue for failed uploads
    private uploadQueue: ScreenshotQueueItem[] = [];
    private captureCount: number = 0;

    /**
     * Start screenshot capture for a section
     */
    startCapture(
        sectionName: string,
        durationMinutes: number,
        videoElement: HTMLVideoElement,
        userName: string,
        userNPM: string
    ): void {
        // Generate random timestamps
        const timestamps = generateRandomTimestamps(durationMinutes, 10);
        this.schedule = createSchedule(timestamps);

        this.startTime = Date.now();
        this.sectionName = sectionName;
        this.userName = userName;
        this.userNPM = userNPM;
        this.videoElement = videoElement;
        this.captureCount = 0;


        // Check every second for capture opportunities
        this.intervalId = setInterval(() => {
            this.checkAndCapture();
        }, 1000);
    }

    /**
     * Check if it's time to capture and do so
     */
    private async checkAndCapture(): Promise<void> {
        const elapsed = Date.now() - this.startTime;

        // Find next uncaptured screenshot
        for (let i = 0; i < this.schedule.length; i++) {
            const item = this.schedule[i];

            if (!item.captured && elapsed >= item.timestamp) {
                // Mark as captured immediately to prevent duplicates
                item.captured = true;
                this.captureCount++;


                await this.performCapture(i + 1);
            }
        }
    }

    /**
     * Perform the actual capture and upload
     */
    private async performCapture(index: number): Promise<void> {
        if (!this.videoElement) {
            console.error('[Screenshot Manager] No video element available');
            return;
        }

        if (!isVideoReady(this.videoElement)) {
            console.warn('[Screenshot Manager] Video not ready for capture');
            return;
        }

        try {
            // Capture snapshot
            const blob = await captureSnapshot(this.videoElement, {
                quality: 0.75,
                format: 'jpeg'
            });

            // Generate filename
            // Format: "Nama User_Section_Timestamp_Index.jpg"
            const timestamp = Date.now();
            const safeName = this.userName.replace(/[^a-zA-Z0-9 ]/g, '').trim(); // Remove special chars but keep spaces
            const safeNPM = this.userNPM.replace(/[^a-zA-Z0-9]/g, '').trim();
            const filename = `${safeNPM}_${safeName}_${this.sectionName}_${timestamp}_${index}.jpg`;


            // Try to upload immediately
            const result = await uploadToImgBB(blob, filename);

            if (!result.success) {
                console.warn('[Screenshot Manager] Upload failed, queuing for retry:', result.error);
                // Queue for retry
                this.uploadQueue.push({ blob, filename });
            }

        } catch (error) {
            console.error('[Screenshot Manager] Capture failed:', error);
        }
    }

    /**
     * Stop capture and cleanup
     */
    stopCapture(): void {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = undefined;
        }

    }

    /**
     * Get current status
     */
    getStatus(): {
        captured: number;
        total: number;
        queued: number;
    } {
        return {
            captured: this.captureCount,
            total: this.schedule.length,
            queued: this.uploadQueue.length
        };
    }

    /**
     * Retry failed uploads
     */
    async retryFailedUploads(
        onProgress?: (current: number, total: number) => void
    ): Promise<{ success: number; failed: number }> {
        let success = 0;
        let failed = 0;

        const queue = [...this.uploadQueue];
        this.uploadQueue = [];

        for (let i = 0; i < queue.length; i++) {
            const item = queue[i];

            const result = await uploadToImgBB(item.blob, item.filename);

            if (result.success) {
                success++;
            } else {
                failed++;
                // Re-queue if still failing
                this.uploadQueue.push(item);
            }

            if (onProgress) {
                onProgress(i + 1, queue.length);
            }
        }

        return { success, failed };
    }
}
