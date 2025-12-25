import express from "express";
import upload from "../middleware/upload.js";
import { analyzeResume } from "../controllers/resumeController.js";
import protect from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/analyze", protect, upload.single("resume"), analyzeResume);
router.get("/history", protect, async (req, res) => {
  const data = await ResumeResult.find({ user: req.user });
  res.json(data);
});





export default router;
