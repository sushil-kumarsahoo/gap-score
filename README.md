# AI Interview Preparation Platform

An AI-driven platform that evaluates target job descriptions against a candidate's resume or background. It calculates a role match score, identifies critical skill gaps, generates targeted technical and behavioral interview questions with model answers, builds a day-by-day preparation roadmap, and produces an ATS-tailored PDF resume.

---

## Project Structure

```
AI-InterviewPreparation/
├── backend/                       # Express.js REST API
│   ├── src/
│   │   ├── config/
│   │   │   └── databse.js         # MongoDB connection setup
│   │   ├── controllers/
│   │   │   ├── auth.controller.js # Register, Login, Logout, Google OAuth, GetMe
│   │   │   └── interview.controller.js # Generate report, fetch history, PDF export
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js # JWT verification & token blacklist check
│   │   │   └── file.middleware.js # Multer configuration for PDF resume uploads
│   │   ├── models/
│   │   │   ├── user.model.js      # User schema (email, name, avatar, googleId)
│   │   │   ├── interviewReport.model.js # Generated strategy schema
│   │   │   └── blackList.model.js # Invalidated JWT tokens
│   │   ├── routes/
│   │   │   ├── auth.routes.js     # /api/auth routes
│   │   │   └── interview.routes.js# /api/interview routes
│   │   ├── services/
│   │   │   └── ai.service.js      # Gemini Flash prompts & Puppeteer PDF generation
│   │   └── app.js                 # Express server configuration, static files & routes
│   ├── server.js                  # Entry point (connects DB, starts port 3000)
│   └── package.json
│
├── frontend/                      # React 19 + Vite Client Application
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx         # Responsive navbar, theme toggle & user popover
│   │   ├── context/
│   │   │   └── ThemeContext.jsx   # Dark / Light mode provider (persisted in localStorage)
│   │   ├── features/
│   │   │   ├── auth/              # Login, Register, Google Auth, AuthContext, Protected Route
│   │   │   ├── interview/         # Dashboard (Home.jsx), Roadmap view (Interview.jsx), API hooks
│   │   │   └── landing/           # Landing page with blueprint grid & feature highlights
│   │   ├── app.routes.jsx         # React Router route definitions
│   │   ├── App.jsx                # Root application component
│   │   ├── index.css              # Tailwind CSS v4 styles & blueprint background utilities
│   │   └── main.jsx               # React entry point with GoogleOAuthProvider
│   ├── vite.config.js             # Vite configuration with @tailwindcss/vite
│   └── package.json
│
├── Dockerfile                     # Multi-stage production build (Frontend + Backend + Chromium)
├── .dockerignore                  # Docker build context exclusions
├── docker-compose.yml             # Orchestration for App and MongoDB containers
├── .env.example                   # Reference template for environment variables
└── README.md
```

---

## Prerequisites (What to Install)

Before running the application, ensure you have:

1. **Docker & Docker Desktop** (Recommended for easiest 1-command startup)
2. **Node.js**: Version `20.x` or higher (if running locally without Docker)
3. **MongoDB**: Local MongoDB community server (port `27017`) or [MongoDB Atlas](https://www.mongodb.com/atlas) (if running without Docker)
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

Spins up the unified fullstack application and a MongoDB database with a single command:

1. Open **Docker Desktop** and ensure the engine is running.
2. In the project root folder, run:
```bash
docker compose up -d --build
```
3. Open your browser:
   * **Full Application (UI + API)**: [http://localhost:3000](http://localhost:3000)
   * **MongoDB (via Compass)**: `mongodb://localhost:27017`

#### Useful Docker Commands:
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
| `GET` | `/api/auth/logout` | Invalidate token and clear cookie | Public |

### Interview Strategy (`/api/interview`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/interview/` | Generate new interview report (PDF/text) | Private |
| `GET` | `/api/interview/` | Fetch all saved interview strategies for user | Private |
| `GET` | `/api/interview/:interviewId` | Fetch a specific interview strategy | Private |
| `POST` | `/api/interview/resume-pdf/:interviewId` | Generate & download ATS-tailored resume PDF | Private |
