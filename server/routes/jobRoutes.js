import express from "express";
import { predictJobs } from "../controllers/jobController.js";
import protect from "../middleware/authMiddleware.js";
import JobPrediction from "../models/JobPrediction.js";

const router = express.Router();

router.post("/predict", protect, predictJobs);
router.get("/history", protect, async (req, res) => {
  const data = await JobPrediction.find({ user: req.user });
  res.json(data);
});




export default router;
