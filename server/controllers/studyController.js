import { generateWithGemini } from "../services/geminiRest.js";
import StudyPlan from "../models/StudyPlan.js";

export const createStudyPlan = async (req, res) => {
  try {
    let { goal } = req.body;

    console.log("REQ BODY:", req.body);

    if (!goal) {
      return res.status(400).json({ message: "Goal is required" });
    }

    if (typeof goal !== "string") {
      return res.status(400).json({ message: "Goal must be a string" });
    }

    goal = goal.trim();
    if (goal.length < 3) {
      return res.status(400).json({ message: "Goal too short" });
    }

    const prompt = `
Create a detailed study plan for this goal:

${goal}

Include:
- Weekly breakdown
- Topics
- Resources
`;

    const planText = await generateWithGemini(prompt);

    if (!planText) {
      throw new Error("Empty Gemini response");
    }

    await StudyPlan.create({
      user: req.user || null,
      goal,
      plan: planText,
    });

    res.status(200).json({ plan: planText });

  } catch (error) {
    console.error(
      "STUDY PLAN ERROR:",
      error.response?.data || error.message
    );

    res.status(500).json({
      error: "Failed to generate study plan",
      details: error.message,
    });
  }
};
