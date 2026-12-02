const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const path = require("path")
const fs = require("fs")

const app = express()
app.use(express.json())
app.use(cookieParser())

// Allow Google Sign-In popup postMessage communication
app.use((req, res, next) => {
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups")
    next()
})

const allowedOrigins = [
    process.env.CLIENT_URL,
    "http://localhost:5173",
    "http://localhost:3000",
].filter(Boolean)

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}))

// require all the routes here
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")

// using all the routes here
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

// Serve frontend build if present (e.g. in Docker)
const publicPath = path.join(__dirname, "../public")
if (fs.existsSync(publicPath)) {
    app.use(express.static(publicPath))
    app.get(/^(?!\/api).*/, (req, res) => {
        res.sendFile(path.join(publicPath, "index.html"))
    })
}

module.exports = app