/**
 * ImgBB Upload Service
 * Simple image hosting for screenshots
 */

import { IMGBB_CONFIG } from '../config/imgbbConfig';

interface UploadResult {
    success: boolean;
    url?: string;
    error?: string;
}

/**
 * Upload image to ImgBB
 * @param imageBlob - The image blob to upload
 * @param filename - Filename (used for tracking only)
 * @returns Promise<UploadResult>
 */
export async function uploadToImgBB(
    imageBlob: Blob,
    filename: string
): Promise<UploadResult> {
    try {
        // Convert blob to base64
        const reader = new FileReader();
        const base64Promise = new Promise<string>((resolve) => {
            reader.onloadend = () => {
                const base64 = (reader.result as string).split(',')[1];
                resolve(base64);
            };
            reader.readAsDataURL(imageBlob);
        });

        const base64Data = await base64Promise;

        // Create form data
        const formData = new FormData();
        formData.append('image', base64Data);
        formData.append('name', filename);

        // Upload to ImgBB
        const response = await fetch(
            `${IMGBB_CONFIG.uploadEndpoint}?key=${IMGBB_CONFIG.apiKey}`,
            {
                method: 'POST',
                body: formData
            }
        );

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Upload failed: ${response.status} - ${errorText}`);
        }

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.error?.message || 'Upload failed');
        }

        const imageUrl = result.data.url;


        return {
            success: true,
            url: imageUrl
        };

    } catch (error) {
        console.error('[ImgBB Upload] Error:', error);
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        };
    }
}

/**
 * Batch upload multiple files
 */
export async function batchUploadToImgBB(
    files: Array<{ blob: Blob; filename: string }>,
    onProgress?: (uploaded: number, total: number) => void
): Promise<{ uploaded: number; failed: number; errors: string[]; urls: string[] }> {
    let uploaded = 0;
    let failed = 0;
    const errors: string[] = [];
    const urls: string[] = [];

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const result = await uploadToImgBB(file.blob, file.filename);

        if (result.success && result.url) {
            uploaded++;
            urls.push(result.url);
        } else {
            failed++;
            errors.push(`${file.filename}: ${result.error}`);
        }

        // Report progress
        if (onProgress) {
            onProgress(uploaded + failed, files.length);
        }
    }

    return { uploaded, failed, errors, urls };
}
