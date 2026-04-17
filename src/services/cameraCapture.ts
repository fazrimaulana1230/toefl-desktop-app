/**
 * Camera Capture Service
 * Captures snapshots from video element using canvas
 */

export interface CaptureOptions {
    quality?: number;      // JPEG quality 0-1 (default: 0.75)
    format?: 'jpeg' | 'png' | 'webp';  // Image format
    maxWidth?: number;     // Max width (maintains aspect ratio)
    maxHeight?: number;    // Max height (maintains aspect ratio)
}

/**
 * Capture snapshot from video element
 * @param videoElement - The HTMLVideoElement to capture from
 * @param options - Capture options
 * @returns Promise<Blob> - Image blob ready for upload
 */
export async function captureSnapshot(
    videoElement: HTMLVideoElement,
    options: CaptureOptions = {}
): Promise<Blob> {
    const {
        quality = 0.75,
        format = 'jpeg',
        maxWidth,
        maxHeight
    } = options;

    // Create canvas
    const canvas = document.createElement('canvas');
    let width = videoElement.videoWidth;
    let height = videoElement.videoHeight;

    // Apply max dimensions if specified
    if (maxWidth && width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
    }
    if (maxHeight && height > maxHeight) {
        width = (width * maxHeight) / height;
        height = maxHeight;
    }

    canvas.width = width;
    canvas.height = height;

    // Draw video frame to canvas
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        throw new Error('Failed to get canvas context');
    }

    ctx.drawImage(videoElement, 0, 0, width, height);

    // Convert to blob
    return new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
            (blob) => {
                if (blob) {
                    resolve(blob);
                } else {
                    reject(new Error('Failed to create blob from canvas'));
                }
            },
            `image/${format}`,
            quality
        );
    });
}

/**
 * Get estimated file size for preview
 */
export function getEstimatedSize(blob: Blob): string {
    const kb = blob.size / 1024;
    if (kb < 1024) {
        return `${kb.toFixed(1)} KB`;
    }
    return `${(kb / 1024).toFixed(2)} MB`;
}

/**
 * Validate video element is ready for capture
 */
export function isVideoReady(videoElement: HTMLVideoElement): boolean {
    return (
        videoElement.readyState >= videoElement.HAVE_CURRENT_DATA &&
        videoElement.videoWidth > 0 &&
        videoElement.videoHeight > 0
    );
}
