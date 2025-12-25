import { generateWithGemini } from "../services/geminiRest.js";
import JobPrediction from "../models/JobPrediction.js";

export const predictJobs = async (req, res) => {
  try {
    let { skills } = req.body;

    if (!skills || skills.length === 0) {
      return res.status(400).json({ message: "Skills are required" });
    }

    if (Array.isArray(skills)) {
      skills = skills.join(", ");
    }

    const prompt = `
    Suggest 5 job roles suitable for the following skills:
    ${skills}
    `;

    const jobsText = await generateWithGemini(prompt);

    if (!jobsText) {
      throw new Error("Failed to generate job predictions from AI");
    }

    const jobs = jobsText
      .split("\n")
      .map(j => j.replace(/^[\-\d\.]+/, "").trim())
      .filter(Boolean);

    await JobPrediction.create({
      user: req.user || null,
      skills,
      jobs,
    });

    res.status(200).json({ jobs });

  } catch (error) {
    console.error("JOB PREDICTION ERROR:", error.response?.data || error.message);
    res.status(500).json({
      message: "Job prediction failed",
      error: error.message,
    });
  }
};
