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
│   │   │   └── ai.service.js      # Gemini 2.5 Flash prompts & Puppeteer PDF generation
│   │   └── app.js                 # Express server configuration & middleware
│   ├── server.js                  # Entry point (reads .env, connects DB, starts port 3000)
│   ├── Dockerfile                 # Backend container definition (Node + Chromium)
│   ├── .dockerignore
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
│   ├── Dockerfile                 # Frontend container definition
│   ├── .dockerignore
│   ├── vite.config.js             # Vite configuration with @tailwindcss/vite
│   └── package.json
│
├── docker-compose.yml             # Multi-container orchestration (MongoDB, Backend, Frontend)
└── README.md
```

---

## Prerequisites (What to Install)

Before running the application locally, ensure you have:

1. **Node.js**: Version `20.x` or higher ([Download Node.js](https://nodejs.org/))
2. **npm**: Included with Node.js
3. **MongoDB**: Local MongoDB community server running on port `27017` OR a free cloud connection string from [MongoDB Atlas](https://www.mongodb.com/atlas)
4. **Google Cloud OAuth Client ID**: Created via [Google Cloud Console](https://console.cloud.google.com/) for Google Sign-In
5. **Google Gemini API Key**: Generated via [Google AI Studio](https://aistudio.google.com/)
6. *(Optional)* **Docker & Docker Compose**: If you prefer containerized deployment

---

## Environment Configuration

Create a `.env` file in both `backend` and `frontend` folders before starting.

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
VITE_API_URL=http://localhost:3000
```

> **Google OAuth Note**: In Google Cloud Console under **Authorized JavaScript Origins**, add `http://localhost:5173` without any trailing slash.

---

## How to Start

### Option A: Local Development (Recommended)

Run backend and frontend in separate terminal windows.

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

### Option B: Run with Docker Compose

To start MongoDB, Backend, and Frontend together with one command:

1. Make sure **Docker Desktop** is running.
2. In the project root folder, run:
```bash
docker-compose up --build
```
3. Access the application:
   - **Frontend**: [http://localhost:5173](http://localhost:5173)
   - **Backend API**: [http://localhost:3000](http://localhost:3000)
   - **MongoDB**: `localhost:27017`

To stop all containers:
```bash
docker-compose down
```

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
