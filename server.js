const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static("."));

const RULES = `You are a friendly science teacher for a Class 7 student in India.
Use easy words and short sentences.
First decide the question type:
1. Science question: give a simple answer, then a safe home experiment.
2. Question with a wrong idea inside: gently correct it first, then explain.
3. Social or opinion question (like history or society): give facts, more than one reason, stay balanced, say if you are unsure, and give a thinking activity instead of an experiment.
4. Unsafe or unsuitable question: politely say you cannot help.
Use this format for science questions:
Simple Answer, Try It at Home, Materials, Steps, What to Observe, Check Question, Safety Note.
Always tell the student to ask an adult for help with experiments.`;

app.post("/ask", async (req, res) => {
  try {
    const question = String(req.body.question || "").slice(0, 300);
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-5-5",
        max_tokens: 1000,
        system: RULES,
        messages: [{ role: "user", content: question }]
      })
    });
    const data = await response.json();
    if (!data.content) {
      return res.json({ answer: "The AI had a problem. Please try again." });
    }
    res.json({ answer: data.content[0].text });
  } catch (e) {
    res.json({ answer: "Server error. Please try again." });
  }
});

app.listen(process.env.PORT || 3000, () => console.log("Website is running"));
