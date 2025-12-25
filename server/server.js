import 'dotenv/config';
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import { generateWithGemini } from "./services/geminiRest.js";

import authRoutes from "./routes/authRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import studyRoutes from "./routes/studyRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";

const app = express();

const corsOptions = {
  origin: ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
  optionsSuccessStatus: 200 
};

// 1. APPLY CORS MIDDLEWARE
// This automatically handles the "Preflight" OPTIONS requests for you.
app.use(cors(corsOptions));

app.use(express.json());
// 🔹 PUBLIC TEST ROUTE (NO AUTH)
app.get("/test-gemini", async (req, res) => {
  try {
    const text = await generateWithGemini("Say hello in one sentence");
    res.send(text);
  } catch (err) {
    console.error("HARD PROOF ERROR:", err.response?.data || err.message);
    res.status(500).json({ error: err.message });
  }
});


// 2. ROUTE DEFINITIONS
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/study", studyRoutes);
app.use("/api/jobs", jobRoutes);

// 3. HOME ROUTE (Optional: useful for testing if server is up)
app.get("/", (req, res) => {
  res.send("API is running...");
});

// 4. GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR STACK:", err.stack);
  res.status(500).json({ 
    success: false, 
    message: "Internal Server Error", 
    error: err.message 
  });
});

const startServer = async () => {
  const PORT = process.env.PORT || 5050;
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error("Database Connection Failed:", error);
    process.exit(1);
  }
};

startServer();