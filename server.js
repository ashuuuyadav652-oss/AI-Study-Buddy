require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/study", async (req, res) => {
  const { topic, mode } = req.body || {};

  if (!topic || typeof topic !== "string" || topic.trim().length < 2) {
    return res.status(400).json({ error: "Please enter a topic first." });
  }

  if (topic.length > 500) {
    return res.status(400).json({ error: "Please keep the topic under 500 characters." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.json({
      demo: true,
      answer: `Demo mode: Your topic is "${topic.trim()}".\\n\\nTo enable AI answers, add your Gemini API key to a local .env file (never upload that file to GitHub), then restart the app.\\n\\nStudy tip: Write down what you already know about this topic, identify one confusing point, and explain the idea in your own words.`
    });
  }

  const instructions = {
    explain: "Explain the topic in simple beginner-friendly language. Use a short definition, key points, and one everyday example.",
    notes: "Create concise revision notes for this topic with headings and bullet points. Keep the language simple.",
    quiz: "Create 5 practice questions about this topic, from easy to moderate. Include an answer key at the end."
  };

  const prompt = `${instructions[mode] || instructions.explain}\\n\\nTopic: ${topic.trim()}`;
  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(apiKey),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.6, maxOutputTokens: 900 }
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      console.error("Gemini API error:", data.error?.message || response.status);
      return res.status(502).json({ error: "AI service could not answer right now. Check your API setup and try again." });
    }

    const answer = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("\\n")
      .trim();

    if (!answer) {
      return res.status(502).json({ error: "The AI returned an empty answer. Please try again." });
    }
    res.json({ demo: false, answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong on the server. Please try again." });
  }
});

app.listen(PORT, () => {
  console.log(`AI Study Buddy running at http://localhost:${PORT}`);
});
