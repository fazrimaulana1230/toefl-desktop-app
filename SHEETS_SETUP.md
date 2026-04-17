# Google Sheets Setup Guide

## How to Set Up Auto-Submit to Google Sheets

This application is integrated with Google Sheets to automatically record test results. Follow these steps to set it up:

---

## 📋 Step 1: Create a Google Sheet

1. Open [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet named **"TOEFL Results"** (or any name you prefer)
3. In the first row (header), fill in the following columns:

| A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|
| Timestamp | Name | Student ID | Listening | Structure | Reading | Total Score | Status |

---

## ⚙️ Step 2: Set Up Google Apps Script

1. In your Google Sheet, click on the **Extensions** menu → **Apps Script**
2. Delete the default code shown
3. Copy and paste the following code:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    const timestamp = new Date(data.timestamp);
    
    // Append row: Timestamp, Name, Student ID, Listening, Structure, Reading, Total, Status
    sheet.appendRow([
      timestamp,
      data.name,
      data.npm,
      data.listeningScore,
      data.structureScore,
      data.readingScore,
      data.totalScore,
      data.status
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Data recorded successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click **Save** (💾) or press Ctrl+S
5. Name the project: **"TOEFL Results API"**

---

## 🚀 Step 3: Deploy Apps Script

1. Click the **Deploy** button → **New deployment**
2. Click the ⚙️ icon next to "Select type" → choose **Web app**
3. Fill in the configuration:
   - **Description**: "TOEFL Results Webhook"
   - **Execute as**: **Me** (your email address)
   - **Who has access**: **Anyone**
4. Click **Deploy**
5. **Authorize access** (follow the prompts to grant permission)
6. **Copy** the Web App URL that appears (e.g., `https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec`)

---

## 🔧 Step 4: Update App Configuration

1. Open `.env` file in the root of your project (Create one from `.env.example` if it doesn't exist).
2. Paste your Web App URL into the `VITE_GOOGLE_SHEETS_WEBHOOK` variable:

```env
VITE_GOOGLE_SHEETS_WEBHOOK=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

---

## 🧪 Integration Testing

1. Run the TOEFL application
2. Enter your name and Student ID, then start the test
3. Complete the test (or skip to the results page)
4. The results will be **automatically** recorded in your Google Sheet!

---

## 📊 Submitted Data Format

Each time a user completes the test, the following data is sent:

```json
{
  "timestamp": "2026-01-27T06:44:00.000Z",
  "name": "John Doe",
  "npm": "2106123456",
  "listeningScore": 24,
  "structureScore": 20,
  "readingScore": 21,
  "totalScore": 217,
  "status": "FAILED"
}
```

---

## 🔒 Security & Privacy

- ✅ Data is transmitted securely via HTTPS
- ✅ Only test results and IDs are sent (no sensitive data)
- ✅ You control the Google Sheet access
- ✅ Auto-submit can be disabled by setting `enabled: false` in `src/config/config.ts`

---

## ❌ Troubleshooting

### Data isn't appearing in the Sheet?
1. Ensure Apps Script is properly deployed
2. Verify "Who has access" is set to **Anyone**
3. Check browser console (F12) for network errors

### "Authorization required" error?
- Re-deploy Apps Script and re-authorize the permissions

### Want to disable auto-submit?
Edit `src/config/config.ts`:
```typescript
enabled: false  // Change to false
```

---

## 📞 Support

If issues persist, check:
- Apps Script Execution logs (in Apps Script editor)
- The application console (F12 → Console tab)

---
**Congratulations! Your auto-recording system is now running! 🎉**
