# 🎓 TOEFL Desktop App

![Electron](https://img.shields.io/badge/Electron-191970?style=for-the-badge&logo=Electron&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Zustand](https://img.shields.io/badge/zustand-%2320232a.svg?style=for-the-badge&logo=react&logoColor=white)

A feature-rich, secure, and professional desktop application built with Electron and React designed for simulating and conducting **TOEFL ITP / PBT** tests. Built with anti-cheat mechanisms, real-time camera monitoring, automated screenshot capture, and a scoring system meticulously aligned with official ETS standards.

---

## 📸 Preview

![App Preview](docs/preview.png)

## 🎯 Purpose
This application is designed to simulate TOEFL exams in a controlled and monitored environment for educational institutions.

## ✨ Key Features

*   **🏆 Standardized TOEFL Scoring**: Calculates final scores accurately mimicking the official PBT/ITP conversion logic (scaled scores ranging from `310` to `677`).
*   **👁️ Anti-Cheat & Camera Monitoring**: Real-time webcam validation and randomized screenshot captures during the test to prevent cheating.
*   **☁️ Auto Upload & Record**: Screenshots are automatically uploaded via the ImgBB API, ensuring evidence retention without bloating local storage.
*   **📊 Google Sheets Integration**: Upon completion, student scores and tracking information are automatically logged directly into a unified Google Sheets document.
*   **🔒 Secure Desktop Environment**: Leverages Electron to enforce a more controlled kiosk-like testing environment.
*   **⚡ Modern & Fast**: Built atop Vite + React + TypeScript, globally styled via TailwindCSS, and state managed by Zustand.

## 🛠️ Technology Stack

*   **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
*   **Desktop Runtime**: [Electron](https://www.electronjs.org/)
*   **Bundler**: [Vite](https://vitejs.dev/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
*   **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/toefl-desktop-app.git
   cd toefl-desktop-app
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Setup environment variables (if any, typically `.env` for Google Sheets API and ImgBB keys).

### Running in Development

To start the application in development mode with HMR (Hot Module Replacement) enabled:

```bash
npm run dev
```

### Packaging / Building for Production

To build the executable application (`.exe` for Windows):

```bash
npm run dist
```

The output installers and executables will be available in the `dist/` folder.

---

## 📂 Project Structure

```text
toefl-desktop-app/
├── public/                 # Static assets (audios, generic icons, templates)
├── src/                    # React Main Application Code
│   ├── components/         # Reusable UI components (CameraPreview, Forms, etc.)
│   ├── data/               # Question banks (Listening, Structure, Reading)
│   ├── pages/              # Primary application views (Sections, Mode Selection, Result)
│   ├── services/           # External API integrations (ImgBB, Google Sheets, Screenshot)
│   ├── store/              # Zustand global state (examStore)
│   ├── utils/              # Helper functions (scoring calculation algorithm)
│   └── App.tsx             # Root React component
├── electron/               # Electron main process configurations
├── package.json            # Node/Vite build scripts & dependencies
└── tailwind.config.js      # Tailwind CSS settings
```
## 🔒 Security Note

This application uses camera monitoring and screenshot capture strictly for exam integrity purposes. All captured media is used only during the examination process to prevent cheating. No background spying or unauthorized data collection occurs.

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⭐ Support
If you like this project, consider giving it a star!

---
*Built with ❤️ for better education scaling.*
