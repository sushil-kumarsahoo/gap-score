# GapScore — AI Role Alignment & Career Readiness Platform

**GapScore** evaluates target job descriptions against a candidate's resume or background. It calculates an objective role alignment score, identifies severity-ranked skill gaps, generates role-specific technical and behavioral Q&As with interviewer intent notes, builds a 7-day catch-up roadmap, and exports an ATS-compliant PDF resume.

---

## About the Project

Job seekers often apply blindly without knowing how well their background matches a job posting or which missing competencies could filter them out before a human ever reads their resume.

**GapScore** acts as an automated role-readiness engine:
1. Paste any target job description and upload a PDF resume (or enter a quick self-description).
2. The backend extracts text from the PDF and runs structured AI evaluation via Google Gemini + Zod JSON schemas.
3. Users receive an actionable blueprint—complete with an alignment score, prioritized skill gaps, interactive Q&A study cards, a 7-day preparation plan, and a tailored single-page ATS PDF resume.

---

## Key Features

- **Role Alignment Score:** Calculates a `0–100%` match score rendered in an interactive SVG progress ring (`Strong Match`, `Good Potential`, or `Focus on Skill Gaps`).
- **Severity-Ranked Skill Gaps:** Flags missing requirements from the job description and classifies each gap by severity (`high`, `medium`, `low`).
- **Interactive Q&A Prep Cards:** Displays role-calibrated technical and behavioral questions inside tabbed study cards featuring **Model Answer**, **Why They Ask** (interviewer intention), and one-click clipboard copy.
- **7-Day Preparation Roadmap:** Builds a day-by-day study plan with focused daily topics and actionable tasks to close flagged skill gaps.
- **ATS-Compliant PDF Resume Export:** Generates and streams a clean, single-column, single-page PDF resume rendered via headless **Puppeteer / Chromium**.
- **Strategy Studio & Searchable Reports (`/dashboard` & `/reports`):** Includes drag-and-drop PDF upload, text self-description fallback, and searchable saved report history.
- **Secure Authentication:** Email/password auth with **bcryptjs** and **HTTP-only JWT cookies** backed by a MongoDB token blacklist on logout, alongside **Google OAuth 2.0** sign-in.
- **Responsive Light/Dark UI:** Mobile-friendly interface defaulting to light mode with persistent theme toggling and an interactive 4-tab landing preview.

---

## Tech Stack

| Layer | Technologies Used | Purpose |
|---|---|---|
| **Frontend** | **React 19**, **Vite 8**, **Tailwind CSS v4**, **React Router 8**, **Lucide React**, **Axios**, `@react-oauth/google` | Fast SPA bundling, utility-first responsive styling, vector icons, protected routing, and credentialed API requests |
| **Backend** | **Node.js 20**, **Express 5**, **Multer**, **pdf-parse** | Modular REST API, in-memory multipart PDF uploads, and server-side resume text extraction |
| **AI & Validation** | **Google Gemini API** (`@google/genai`), **Zod** (`z.toJSONSchema`) | Enforces strict JSON output schemas so AI responses remain deterministic for UI and database persistence |
| **PDF Engine** | **Puppeteer** + **System Chromium** | Converts ATS-formatted HTML resumes into reliable, downloadable PDFs |
| **Database & Auth** | **MongoDB**, **Mongoose 9**, **JWT**, **bcryptjs**, **google-auth-library** | Persists users, saved blueprints, and blacklisted JWTs; verifies Google ID tokens server-side |
| **DevOps** | **Docker** (multi-stage build), **Docker Compose** | Packages the Vite static build, Express server, Chromium binary, and MongoDB 7.0 into a single-command deployment |

---

## Project Structure

```text
gap-score/
├── backend/                           # Express.js REST API
│   ├── src/
│   │   ├── config/
│   │   │   └── databse.js             # MongoDB connection setup
│   │   ├── controllers/
│   │   │   ├── auth.controller.js     # Register, Login, Logout, Google OAuth, GetMe
│   │   │   └── interview.controller.js # Generate blueprint, fetch history, PDF export
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js     # JWT verification & token blacklist check
│   │   │   └── file.middleware.js     # Multer configuration for PDF resume uploads
│   │   ├── models/
│   │   │   ├── user.model.js          # User schema (username, email, avatar, googleId)
│   │   │   ├── interviewReport.model.js # Generated blueprint & roadmap schema
│   │   │   └── blackList.model.js     # Invalidated JWT tokens
│   │   ├── routes/
│   │   │   ├── auth.routes.js         # /api/auth routes
│   │   │   └── interview.routes.js    # /api/interview routes
│   │   ├── services/
│   │   │   └── ai.service.js          # Gemini prompts, Zod schemas & Puppeteer PDF export
│   │   └── app.js                     # Express server, CORS, COOP headers & static SPA serving
│   ├── server.js                      # Entry point (connects DB, starts port 3000)
│   └── package.json
│
├── frontend/                          # React 19 + Vite Client Application
│   ├── public/
│   │   └── favicon.svg                # Custom GapScore G-gauge SVG favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── BrandLogo.jsx          # Custom GapScore G-gauge logo & wordmark
│   │   │   ├── Footer.jsx             # Reusable full & compact responsive footer
│   │   │   └── Navbar.jsx             # Responsive navbar, theme toggle & user popover
│   │   ├── context/
│   │   │   └── ThemeContext.jsx       # Light / Dark mode provider (defaults to light)
│   │   ├── features/
│   │   │   ├── auth/                  # Login, Register, UserMenu, AuthContext, Protected Route
│   │   │   ├── interview/             # Studio (Home.jsx), Blueprint (Interview.jsx), MyReports.jsx
│   │   │   └── landing/               # Landing page with interactive 4-tab preview
│   │   ├── app.routes.jsx             # React Router route definitions
│   │   ├── App.jsx                    # Root application component
│   │   ├── index.css                  # Tailwind CSS v4 tokens & architectural dot utilities
│   │   └── main.jsx                   # React entry point with GoogleOAuthProvider
│   ├── vite.config.js                 # Vite configuration with @tailwindcss/vite
│   └── package.json
│
├── Dockerfile                         # Multi-stage production build (Frontend + Backend + Chromium)
├── .dockerignore                      # Docker build context exclusions
├── docker-compose.yml                 # Orchestration for App and MongoDB 7.0 containers
├── .env.example                       # Reference template for environment variables
└── README.md
```

---

## Prerequisites

Before running the application, ensure you have:

1. **Docker & Docker Desktop** (Recommended for 1-command startup)
2. **Node.js**: Version `20.x` or higher (if running locally without Docker)
3. **MongoDB**: Local MongoDB community server (port `27017`) or [MongoDB Atlas](https://www.mongodb.com/atlas) (if running locally without Docker)
4. **Google Gemini API Key**: From [Google AI Studio](https://aistudio.google.com/)
5. **Google Cloud OAuth Client ID**: From [Google Cloud Console](https://console.cloud.google.com/) (for Google Sign-In)

---

## Environment Configuration

Configure your environment variables before starting:

### 1. `backend/.env`
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/interview-master
JWT_SECRET=your_jwt_secret_key_here
GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

### 2. `frontend/.env`
```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

> **Google OAuth Note**: In Google Cloud Console under **Authorized JavaScript Origins**, add both `http://localhost:5173` (for local dev) and `http://localhost:3000` (for Docker), without any trailing slash.

---

## How to Run the App

### Option A: Run with Docker Compose (Recommended)

Spins up the unified full-stack application and a MongoDB 7.0 database with a single command:

1. Open **Docker Desktop** and ensure the engine is running.
2. In the project root folder, run:
```bash
docker compose up -d --build
```
3. Open your browser:
   * **Full Application (UI + API)**: [http://localhost:3000](http://localhost:3000)
   * **MongoDB (via Compass)**: `mongodb://localhost:27017`

#### Useful Docker Commands
* **Build image only:**
  ```bash
  docker compose build
  ```
* **View live server logs:**
  ```bash
  docker compose logs -f app
  ```
* **Stop all containers:**
  ```bash
  docker compose down
  ```

---

### Option B: Run Locally Without Docker

Run backend and frontend separately in two terminal windows:

#### 1. Start the Backend API
```bash
cd backend
npm install
npm run dev
```
*Backend runs on:* `http://localhost:3000`

#### 2. Start the Frontend Client
```bash
cd frontend
npm install
npm run dev
```
*Frontend runs on:* `http://localhost:5173`

---

## Key API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register new user with email & password | Public |
| `POST` | `/api/auth/login` | Log in user and set HTTP-only cookie | Public |
| `POST` | `/api/auth/google` | Verify Google ID token and log in | Public |
| `GET` | `/api/auth/get-me` | Get currently logged-in user profile | Private |
| `GET` | `/api/auth/logout` | Blacklist token and clear cookie | Public |

### Role Blueprint & Reports (`/api/interview`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/interview/` | Generate new blueprint report (PDF upload or text) | Private |
| `GET` | `/api/interview/` | Fetch all saved reports for logged-in user | Private |
| `GET` | `/api/interview/report/:interviewId` | Fetch a specific blueprint report by ID | Private |
| `POST` | `/api/interview/resume/pdf/:interviewId` | Generate & download ATS-tailored PDF resume | Private |
