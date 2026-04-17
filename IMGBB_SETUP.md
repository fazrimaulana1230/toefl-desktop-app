# ImgBB Setup Guide 📸

## How to Set Up Auto-Screenshot Uploads

To prevent cheating and monitor the examination, this application takes randomized screenshots using the student's camera (when running Official Exam mode). To avoid bloating local storage and servers, these screenshots are seamlessly uploaded as lightweight compressed images to **ImgBB**. 

Follow these steps to configure your own free ImgBB API key:

---

## 📋 Step 1: Create an ImgBB Account & Get API Key

1. Go to the [ImgBB API Page](https://api.imgbb.com/).
2. Create an account or log in with your existing account.
3. Click on the **"Add API Key"** button (or it may already be visible on the dashboard).
4. Enter any naming title for your application (e.g., `TOEFL Exam Tracker`) and generate the key.
5. **Copy** the 32-character alphanumeric API key provided.

*(Example format of a key: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)*

---

## ⚙️ Step 2: Update Your `.env` File

Since your API key is private, it must be securely stored in the `.env` file instead of hardcoded inside the source code.

1. Locate the `.env` file in the root directory of this project. (If it doesn't exist, create one by making a copy of `.env.example`).
2. Paste the copied API key into the `VITE_IMGBB_API_KEY` variable:

```env
VITE_IMGBB_API_KEY=your_copied_api_key_here
```

*(Note: Do not intentionally commit the `.env` file to GitHub or any public tracking system. It is automatically ignored via `.gitignore`.)*

---

## 🚀 Step 3: Test the Integration

1. Start the application using `npm run dev` or build it.
2. Select **"Official Exam"** mode (Simulation mode usually bypasses screenshots).
3. Allow the camera permissions when prompted.
4. Begin the test! The system will quietly capture random localized snapshots and upload them automatically throughout the section duration.
5. You can view the uploaded image URLs appended directly alongside the respective student's test result row in your Google Sheets tracking document (assuming you have also finished the [Google Sheets Setup](SHEETS_SETUP.md)).

---

## 🔒 Security & Privacy

- ✅ Images are uploaded immediately as base64 encodings without permanently bloating the student's local computer storage.
- ✅ All configuration secrets rely on environment variables.
- ✅ **Disclaimer:** To comply with standard privacy norms, ensure your students are adequately informed that their webcam will be monitored strictly during the test duration.
