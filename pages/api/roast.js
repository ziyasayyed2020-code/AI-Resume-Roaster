
const analyzeResume = require("../../lib/claude");

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const { resumeText } = req.body;

    if (!resumeText || !resumeText.trim()) {
      return res.status(400).json({
        error: "Resume text is required.",
      });
    }

    const feedback = await analyzeResume(resumeText);

    return res.status(200).json({
      message: "Resume analysis completed!",
      feedback,
    });

  } catch (error) {
    console.error("Roast API error:", error);

    return res.status(500).json({
      error: "AI analysis failed. Please try again.",
    });
  }
}

