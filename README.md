# CyberSafe Sri Lanka

**A bilingual, interactive cybersecurity awareness learning platform for non-technical adults in Sri Lanka.**

CyberSafe Sri Lanka is an MSc Information Technology research project developed at **UWE Bristol**. It brings together practical cybersecurity lessons, Sinhala and English learning content, local scam scenarios, interactive quizzes and explainable learning guidance.

**[🌐 Explore the live website](https://cyber-safe-sri-lanka-88uz.vercel.app)**

> **Research prototype:** This platform is designed for learning and research, not as a professional fraud-detection or banking-security service. Please use fictional examples only. Never enter real passwords, OTPs, banking information or other sensitive personal details.

## Project overview

Many people understand basic online safety advice but still find it difficult to recognise suspicious messages and decide what to do. CyberSafe Sri Lanka provides hands-on learning with locally relevant examples, such as fake bank alerts, job-offer scams, suspicious links, OTP requests and impersonation.

The main research focus is **explainable, concept-specific adaptive practice**: identifying concepts a learner struggles with, providing understandable feedback and investigating whether targeted practice offers benefits over a fixed learning pathway. The evaluation remains a research objective; no participant-study results are claimed here.

## Screenshots

### 1. Learning dashboard

The main learner workspace shows the learning journey, progress, streak and quick access to lessons and assistance.

<img src="screenshots/01-learning-dashboard.png" alt="CyberSafe Sri Lanka learning dashboard with learner welcome, progress and navigation" width="950" />

### 2. Six cybersecurity learning modules

The platform organises cybersecurity learning into six practical topics, each with lesson stages and progress indicators.

<img src="screenshots/02-six-learning-modules.png" alt="Six CyberSafe Sri Lanka modules: phishing, online scams, OTP safety, password safety, social engineering and safe browsing" width="950" />

### 3. Explainable adaptive-learning feedback

After a quiz, learners can see their score, the concepts they found difficult, and an explanation of the recommended support or challenge pathway. The screenshot shows illustrative learner performance, not research findings.

<img src="screenshots/03-adaptive-learning-feedback.jpeg" alt="Online scams quiz result identifying weak concepts and explaining an adaptive support recommendation" width="490" />

### 4. CyberSafe Help Assistant

The Google Gemini-powered assistant is designed to answer cybersecurity learning questions in simple language. It runs through a backend API and requires a server-side API key.

<img src="screenshots/04-cybersafe-assistant.png" alt="CyberSafe Assistant chat interface alongside the learner dashboard" width="950" />

### 5. Scam-message checker

The machine-learning demonstration classifies example messages as likely scam or safer, with confidence when supported by the model. **A prediction is not proof that a real message is safe.**

<img src="screenshots/05-scam-message-checker.png" alt="Scam-message checker showing a fictional bank-alert example classified as likely scam" width="950" />

## Features

- **Six learning topics:** phishing, online scams, OTP safety, password safety, social engineering and safe browsing.
- **Sinhala and English content:** bilingual questions, explanations and locally familiar scenarios.
- **Interactive learning:** a structured bank of **270 bilingual questions**, with 18 lesson videos across introductory, support and challenge activities.
- **Explainable learning guidance:** quiz results track incorrect answers by concept, identify areas for improvement and display a suggested support or challenge pathway.
- **Rule-based adaptive engine:** separate TypeScript logic for ranking weak concepts and prioritising related practice questions. End-to-end integration and comparative evaluation should be verified before reporting effectiveness.
- **Practice lab:** scenario-based questions with immediate feedback.
- **Scam-message checker:** a Python/scikit-learn classifier returns a training-oriented scam/safe prediction and confidence when available.
- **CyberSafe Assistant:** a Gemini-powered tutor for cybersecurity questions; it uses a backend API, not a public browser API key.
- **Progress and achievements:** learner account, progress tracking, stages and certificates.

## Technology stack

| Component | Technology |
| --- | --- |
| Frontend | Next.js, React, TypeScript, CSS |
| Backend API | Python, Flask |
| Learning logic | TypeScript, concept-tagged question bank, rule-based guidance |
| Scam-message classification | scikit-learn, joblib |
| AI learning assistant | Google Gemini API |
| Prototype data storage | SQLite |
| Deployment | Vercel (website), Render (backend) |

## How the system works

```text
Learner (web browser)
        |
        v
Next.js / React frontend (Vercel)
        |
        v
Flask API (Render)
   |            |                  |
   v            v                  v
SQLite      Scam classifier     Gemini API
(progress)  (example messages) (learning assistant)
```

The quiz and learning-guidance code uses topic and concept tags to record performance. The backend supports account access, stored progress and the two AI-related supporting features.

## Run locally (Windows / Visual Studio Code)

### Requirements

- [Visual Studio Code](https://code.visualstudio.com/)
- [Node.js](https://nodejs.org/) **20.9 or later** (tested with Node.js 22)
- [Python](https://www.python.org/downloads/) **3.12 or 3.13** (tested with 3.12)
- A [Google Gemini API key](https://aistudio.google.com/apikey) **only if you want to use the chatbot**

### 1. Open the project

Clone the repository or download the project, and open its root folder in VS Code. The root folder contains `package.json`, `app/`, `components/` and `backend/`.

### 2. Install frontend dependencies

In a terminal at the repository root:

```powershell
npm ci
```

If the lockfile is unavailable or `npm ci` fails, run `npm install` instead.

### 3. Install backend dependencies

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Create your private configuration file from the example:

```powershell
Copy-Item .env.example .env
```

Open `backend/.env` and, if you want the chatbot, set:

```dotenv
GEMINI_API_KEY=replace-with-your-own-private-key
```

**Never commit `.env`, `.env.local`, real API keys, passwords, or SQLite files containing personal data.**

### 4. Run the Flask backend

In the backend terminal:

```powershell
python app.py
```

The API runs locally at `http://localhost:5000` by default. Leave this terminal open.

### 5. Run the frontend

Open a second terminal at the project root:

```powershell
npm run dev
```

Open **http://localhost:3000** to use the website.

## Environment configuration

### Backend (`backend/.env` locally, Render environment variables when deployed)

| Variable | Purpose |
| --- | --- |
| `GEMINI_API_KEY` | Private key required by the learning assistant |
| `GEMINI_MODEL` | Optional Gemini model selection |
| `FRONTEND_ORIGIN` | Allowed frontend origin(s) for browser API requests |
| `PORT` | Backend port; locally defaults to `5000` |
| `CHAT_RATE_LIMIT` | Optional chat request limit |

### Frontend (`.env.local` locally, Vercel environment variables when deployed)

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000
```

`NEXT_PUBLIC_API_URL` is the **public backend address**, not a secret. For the deployed website, configure it with the Render backend URL and set the backend's `FRONTEND_ORIGIN` to the Vercel website URL. Deployments need to be refreshed after changing the relevant settings.

## Repository structure

```text
app/                         Next.js pages and app styles
components/                  Landing page, dashboard, guidance and certificate
lib/                         Bilingual question bank and learning rules
public/videos/               Lesson videos
backend/app.py               Flask API routes
backend/requirements.txt     Python dependencies
backend/                     Scam classifier model and private local config
screenshots/                 README screenshots
README.md                    Project introduction and setup instructions
```

## Research focus and evaluation status

**Research question:** Can explainable, concept-specific adaptive cybersecurity practice improve immediate cybersecurity knowledge and scam-recognition performance compared with a non-adaptive practice pathway among non-technical adults in Sri Lanka?

The proposed study considers pre/post knowledge tests, scam-identification tasks, usability using the System Usability Scale (SUS), and participant feedback. A fixed-sequence non-adaptive comparison, study instruments, ethical approval and pilot testing must be established as required before drawing research conclusions.

**The screenshot examples demonstrate interface functionality, not evidence of measured learning effectiveness.**

## Safety and privacy

- This is a **learning prototype**, not a certified or official scam-detection service.
- Do not enter real credentials, OTPs, banking details or sensitive scam reports.
- Scam classifier predictions may be incorrect; verify suspicious messages through official channels.
- Keep Gemini credentials and other secrets in **server-side** environment variables only.
- A free hosted prototype may have limitations in availability and persistent data storage; review these before involving real research participants.

---

**CyberSafe Sri Lanka** · MSc Information Technology project · UWE Bristol
