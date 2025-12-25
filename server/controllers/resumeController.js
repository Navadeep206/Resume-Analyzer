import { generateWithGemini } from "../services/geminiRest.js";
import { parsePDF } from "../utils/resumeParser.js";
import ResumeResult from "../models/ResumeResult.js";

export const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No resume file uploaded" });
    }

    // Extract text from PDF
    const text = await parsePDF(req.file.buffer);

    const prompt = `
Analyze the following resume and provide:
1. Key skills
2. Strengths
3. Weaknesses
4. Job role recommendations

Resume text:
${text}
`;

    console.log("Analyzing resume with Gemini (REST)...");

    // ✅ REST call (returns plain text)
    const analysis = await generateWithGemini(prompt);

    await ResumeResult.create({
      user: req.user || null,
      analysis,
    });

    res.status(200).json({ analysis });

  } catch (error) {
    console.error("GEMINI RESUME ANALYSIS ERROR:", error);

    res.status(500).json({
      message: "Resume analysis failed",
      error: error.message,
    });
  }
};
