// Google Sheets Configuration
export const GOOGLE_SHEETS_CONFIG = {
    // Webhook URL dari Google Apps Script
    webhookUrl: import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK || '',

    // Enable/disable automatic submission
    enabled: true,
};
