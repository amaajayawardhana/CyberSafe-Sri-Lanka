# CyberSafe Sri Lanka

**A bilingual, interactive cybersecurity awareness platform for non-technical adults in Sri Lanka.**

CyberSafe Sri Lanka is an MSc Information Technology research project developed at UWE Bristol. It helps learners practise recognising common online threats through Sinhala/English content, locally relevant examples, quizzes and learning guidance.

**Live website:** https://cyber-safe-sri-lanka-88uz.vercel.app

> **Research prototype:** CyberSafe Sri Lanka is an educational tool, not a professional fraud-detection service. Do not enter real passwords, one-time passwords (OTPs), banking details or sensitive personal information. The learning content and evaluation materials require review and testing before use in a formal research study.

## Features

- **Six learning topics:** phishing, online scams, OTP safety, password safety, social engineering and safe browsing.
- **Sinhala and English:** bilingual questions, explanations and scenarios.
- **Interactive learning:** a question bank with 270 bilingual questions and 18 lesson videos covering introduction, support and challenge activities.
- **Learning guidance:** quizzes track progress, identify concepts with incorrect answers and recommend a support or challenge pathway.
- **Practice lab:** scenario-based questions with immediate feedback.
- **Scam-message checker:** a Python machine-learning model classifies example text as likely scam or safer, with a confidence value when available. It is for learning purposes only.
- **CyberSafe Assistant:** a Google Gemini-powered chat assistant for cybersecurity learning questions. A valid Gemini API key is required.
- **Learner dashboard:** account access, progress tracking and certificates.

The separate adaptive-engine module also defines concept-specific question-selection rules. Its full integration and comparison against a non-adaptive condition should be confirmed and tested before making research-effectiveness claims.

## Technology stack

| Part | Technology |
| --- | --- |
| Frontend | Next.js, React, TypeScript |
| Backend API | Python, Flask |
| Scam classification | scikit-learn, joblib |
| Chat assistant | Google Gemini API |
| Local database | SQLite |
| Deployment | Vercel (frontend), Render (backend) |

## Run locally (Windows / VS Code)

### Prerequisites

- Visual Studio Code
- Node.js 20.9 or newer (Node.js 22 tested)
- Python 3.12 or 3.13 (Python 3.12 tested)
- A Google Gemini API key **only if you want to use the chatbot**

### 1. Open the project

Open the repository folder in Visual Studio Code, then open **Terminal > New Terminal**.

### 2. Install frontend dependencies

From the repository root:

```powershell
npm ci
```

If `npm ci` fails because the lockfile is unavailable, try `npm install`.

### 3. Install backend dependencies

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

If you have a `backend/.env.example` file, create a local copy:

```powershell
Copy-Item .env.example .env
```

To enable the chatbot, add your personal key to `backend/.env`:

```dotenv
GEMINI_API_KEY=your-own-key-here
```

**Never commit `backend/.env`, `.env.local`, an API key or database files containing user data to GitHub.**

### 4. Start the backend

In the VS Code terminal inside `backend`, run:

```powershell
python app.py
```

The local API runs at **http://localhost:5000** by default.

### 5. Start the frontend

Open a **second** VS Code terminal at the repository root:

```powershell
npm run dev
```

Open **http://localhost:3000** in your browser.

## Configuration

### Backend (`backend/.env`, for local development)

| Variable | Purpose |
| --- | --- |
| `GEMINI_API_KEY` | Private Google Gemini API key for the chat assistant |
| `GEMINI_MODEL` | Optional Gemini model selection |
| `FRONTEND_ORIGIN` | Comma-separated browser origins permitted to call the API |
| `PORT` | Backend listening port (default: `5000` locally) |
| `CHAT_RATE_LIMIT` | Optional chat request limit |

### Frontend (`.env.local`, if needed)

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000
```

`NEXT_PUBLIC_API_URL` contains a **public API address**, not a secret. For deployment, point it to your deployed backend. Set the backend's `FRONTEND_ORIGIN` to the deployed frontend address.

## Project structure

```text
app/                 Next.js pages and styling
components/          Interface, dashboard and certificate components
lib/                 Bilingual question bank and learning guidance
public/videos/       Lesson videos
backend/app.py       Flask API
backend/             ML model, requirements and local configuration
```

## Research focus

The project investigates how localised, explainable and concept-aware practice could support cybersecurity knowledge and scam-recognition skills for non-technical adults in Sri Lanka. A planned evaluation considers knowledge tests, scam-recognition tasks, usability and comparison with non-adaptive practice. **No effectiveness results are claimed here until participant evaluation is completed.**

## Security and responsible use

- Never share API keys, passwords, OTPs or personal banking information in issues, screenshots or chat messages.
- Do not treat scam-checker predictions as proof that a message is safe.
- The repository and demonstration deployment are research prototypes; review security, privacy and data persistence before collecting research-participant data.

## Setup documentation

See the project's **CyberSafe Sri Lanka: Setup Guide for Visual Studio Code** for a longer local installation and troubleshooting walkthrough.

---

**Project:** CyberSafe Sri Lanka | MSc Information Technology, UWE Bristol
