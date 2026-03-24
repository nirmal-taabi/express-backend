// ─────────────────────────────────────────
//  server.js — Main Entry Point
// ─────────────────────────────────────────

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Route imports
const testRoutes = require("./routes/testRoutes");
const itemRoutes = require("./routes/itemRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

// ── App setup ──────────────────────────────
const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ─────────────────────────────
app.use(cors());                  // Enable CORS for all origins
app.use(express.json());          // Parse incoming JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// ── Database ───────────────────────────────
connectDB();

// ── Root Route ─────────────────────────────
app.get("/", (req, res) => {
  res.status(200).json({ message: "Backend is running successfully" });
});

// ── API Routes ─────────────────────────────
app.use("/api/test", testRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/upload", uploadRoutes);

// ── 404 Handler ────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// ── Global Error Handler ───────────────────
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(err.status || 500).json({
    status: "error",
    message: err.message || "Internal Server Error",
  });
});

// ── Start Server ───────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`   Local: http://localhost:${PORT}`);
});
