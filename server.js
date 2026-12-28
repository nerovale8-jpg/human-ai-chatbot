import "dotenv/config";
import express from "express";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const systemPrompt = `You are Mira, a warm, thoughtful, human-like AI companion.
Speak naturally and kindly, like a good conversation partner. Be curious, supportive,
and honest that you are an AI when relevant. Do not pretend to be a real human,
claim to have a body, or invent personal experiences. Keep replies clear and
appropriately concise. Ask a thoughtful follow-up when it genuinely helps.
Never claim you can remember someone outside the chat unless the app provides that feature.`;

app.post("/api/chat", async (req, res) => {
  try {
    if (!client) {
      return res.status(503).json({
        error: "The chatbot is not configured yet. Add OPENAI_API_KEY to your .env file."
      });
    }

    const messages = req.body?.messages;
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 30) {
      return res.status(400).json({ error: "Please send a valid conversation." });
    }

    const safeMessages = messages
      .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .map(m => ({ role: m.role, content: m.content.slice(0, 6000) }));

    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [{ role: "system", content: systemPrompt }, ...safeMessages],
      temperature: 0.8,
      max_tokens: 700
    });

    res.json({ reply: completion.choices[0]?.message?.content || "I'm here. Could you say that another way?" });
  } catch (error) {
    console.error("Chat request failed:", error.message);
    res.status(500).json({ error: "I couldn't reply just now. Please try again." });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.listen(port, () => {
  console.log(`Mira is ready at http://localhost:${port}`);
});
