import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // AI Setup - Lazy init
  let _ai: any = null;
  function getAI() {
    if (!_ai) {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not set");
      }
      _ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return _ai;
  }

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // AI Recommendation Endpoint
  app.post("/api/recommendations", async (req, res) => {
    try {
      const { userReadingHistory, wellBeingNotes } = req.body;
      const ai = getAI();

      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `
        You are a spiritual mentor for FDIM Church. 
        Based on these scriptures highlighted/read: ${JSON.stringify(userReadingHistory)}
        And these general life notes: ${JSON.stringify(wellBeingNotes)}
        
        Provide 3 encouraging bullet points and a suggested scripture for their week.
        Format as raw JSON: { "points": [], "suggestedScripture": "" }
      `});

      const responseText = result.text;
      const cleaned = responseText.replace(/```json|```/g, "").trim();
      res.json(JSON.parse(cleaned));
    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({ error: "Failed to generate recommendations" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
