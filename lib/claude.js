
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function analyzeResume(resumeText) {
  if (!resumeText || !resumeText.trim()) {
    throw new Error("Resume text is empty.");
  }

  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `You are an expert resume reviewer with a witty sense of humour.

Analyse the resume honestly and provide constructive feedback.

Return ONLY valid JSON with this structure:
{
  "score": 75,
  "roast": "A funny but helpful review of the resume.",
  "suggestions": [
    "First improvement suggestion",
    "Second improvement suggestion",
    "Third improvement suggestion"
  ]
}

The score must be between 0 and 100.
Provide exactly three practical suggestions.
Be funny but respectful. Never invent qualifications or experience.`,
      },
      {
        role: "user",
        content: `Analyse this resume:\n\n${resumeText}`,
      },
    ],
    model: "openai/gpt-oss-20b",
    response_format: {
      type: "json_object",
    },
    temperature: 0.7,
  });

  const result = completion.choices[0].message.content;

  return JSON.parse(result);
}

module.exports = analyzeResume;

