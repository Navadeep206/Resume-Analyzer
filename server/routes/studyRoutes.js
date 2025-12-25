import express from "express";
import { createStudyPlan } from "../controllers/studyController.js";
import protect from "../middleware/authMiddleware.js";
import StudyPlan from "../models/StudyPlan.js";

const router = express.Router();

router.options("/plan", (req, res) => {
  res.sendStatus(200);
});

router.post("/plan", protect, createStudyPlan);

router.get("/history", protect, async (req, res) => {
  const data = await StudyPlan.find({ user: req.user });
  res.json(data);
});



export default router;
