/**
 * Screenshot Scheduler
 * Generates random timestamps for screenshot capture
 */

export interface ScheduleItem {
    timestamp: number;  // milliseconds from start
    captured: boolean;
}

/**
 * Generate random timestamps for screenshot capture
 * @param durationMinutes - Duration of the section in minutes
 * @param count - Number of screenshots to take (default: 10)
 * @returns Array of timestamps in milliseconds, sorted chronologically
 */
export function generateRandomTimestamps(
    durationMinutes: number,
    count: number = 10
): number[] {
    const durationMs = durationMinutes * 60 * 1000;
    const timestamps: number[] = [];

    // Generate random timestamps
    for (let i = 0; i < count; i++) {
        const randomTime = Math.floor(Math.random() * durationMs);
        timestamps.push(randomTime);
    }

    // Sort chronologically
    return timestamps.sort((a, b) => a - b);
}

/**
 * Create schedule items from timestamps
 */
export function createSchedule(timestamps: number[]): ScheduleItem[] {
    return timestamps.map(timestamp => ({
        timestamp,
        captured: false
    }));
}

/**
 * Format timestamp for display
 */
export function formatTimestamp(ms: number): string {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}
