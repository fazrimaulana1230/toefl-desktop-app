import { GOOGLE_SHEETS_CONFIG } from '../config/config';
import { getDeviceId } from '../utils/device';


export interface ExamResult {
    timestamp: string;
    name: string;
    npm: string;
    listeningScore: number;
    structureScore: number;
    readingScore: number;
    totalScore: number;
    status: 'PASSED' | 'FAILED';
    deviceId?: string;
}


export async function submitResultToSheets(result: ExamResult): Promise<{ success: boolean; error?: string }> {
    if (!GOOGLE_SHEETS_CONFIG.enabled) {
        return { success: false, error: 'Integration disabled' };
    }

    try {

        const deviceId = await getDeviceId();
        const submissionData = { ...result, deviceId, action: 'submit_result' };

        await fetch(GOOGLE_SHEETS_CONFIG.webhookUrl, {
            method: 'POST',
            mode: 'no-cors', // Important for Google Apps Script
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(submissionData),
        });

        return { success: true };
    } catch (error) {
        console.error('Failed to submit result to Google Sheets:', error);

        // Check if it's a network error
        if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
            return { success: false, error: 'network' };
        }

        return { success: false, error: 'unknown' };
    }
}

export interface PermissionResult {
    allowed: boolean;
    reason?: string;
    error?: string;
}

export async function checkExamPermission(npm: string): Promise<PermissionResult> {
    if (!GOOGLE_SHEETS_CONFIG.enabled) {
        return { allowed: true };
    }

    try {
        const deviceId = await getDeviceId();
        const response = await fetch(GOOGLE_SHEETS_CONFIG.webhookUrl, {
            method: 'POST',
            // mode: 'cors', // We need response, so 'no-cors' wont work if we want to read body. 
            // BUT Google Apps Script Web App by default has CORS issues if not handled perfectly.
            // Usually, for "no-cors", we can't read the response.
            // However, to GET PERMISSION, we MUST read the response.
            // Standard fetch to GAS Web App with `redirect: 'follow'` usually works for GET/POST if published as "Anyone".

            // Let's try standard POST. If GAS returns JSON, we need to read it.
            headers: {
                'Content-Type': 'text/plain;charset=utf-8', // "application/json" sometimes triggers preflight which GAS hates
            },
            body: JSON.stringify({
                action: 'check_permission',
                npm,
                deviceId
            }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return {
            allowed: data.allowed,
            reason: data.reason
        };

    } catch (error) {
        console.error('Failed to check permission:', error);
        return {
            allowed: false,
            error: 'Gagal menghubungi server. Pastikan koneksi internet stabil.'
        };
    }
}
