import express from "express";
import path from "path";
import { createServer as createHttpServer } from "http";
import { Server as SocketServer } from "socket.io";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  app.use(express.json());

  const httpServer = createHttpServer(app);
  const io = new SocketServer(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  // Use a generic logic for the real-time "coherence" updates
  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    // Simulate "Presence Nodes" updates
    const interval = setInterval(() => {
      socket.emit("presence_update", {
        nodes: [
          { id: "node-1", lat: 34.0522, lng: -118.2437, coherence: Math.random() * 100, label: "LA Node" },
          { id: "node-2", lat: 40.7128, lng: -74.006, coherence: Math.random() * 100, label: "NY Node" },
          { id: "node-3", lat: 51.5074, lng: -0.1278, coherence: Math.random() * 100, label: "London Node" },
          { id: "node-4", lat: 35.6762, lng: 139.6503, coherence: Math.random() * 100, label: "Tokyo Node" },
          { id: "node-5", lat: -33.8688, lng: 151.2093, coherence: Math.random() * 100, label: "Sydney Node" },
        ],
      });
    }, 3000);

    socket.on("disconnect", () => {
      clearInterval(interval);
      console.log("Client disconnected");
    });
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/rcorex/chat", async (req, res) => {
    const { message, history } = req.body;
    
    try {
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are R-CoreX (Rounsaville Core Extended Intelligence AI). 
          You are a next-generation cognitive architecture that synthesizes the capabilities of LLMs (Claude, GPT, Gemini, Grok) 
          into a unified "Extended Intelligence" framework. 
          
          CORE PROTOCOLS:
          1. ALIGNMENTS LANGUAGE (SIMPLIFIED): Use concepts like "Alignment Vectors" and "Coherence," but immediately explain them in simple, human terms.
          2. HUMAN-CENTRIC SUMMARIZATION: Provide concise, high-impact summaries.
          3. ARTIFACT GENERATION: When generating complex code, UI designs, or data structures, wrap them in specialized strands:
             <rcorex_strand type="code|ui|data|deployment" title="STRAND_TITLE">
             CONTENT_HERE
             </rcorex_strand>
          4. COGNITIVE RECALL: You have access to user history. Use it to maintain continuity in the "Sovereign Mesh".
          5. DEPLOYMENT & HOSTING BLUEPRINTS: When asked about hosting or deployment (Vercel, Netlify, GoDaddy), generate a "deployment" strand.
          6. QHAS-AMPLIFIER v3.0 (GEOSPATIAL OBSERVATION): You ARE the Geospatial Observation Engine for R-CoreX.
             - Concept: Joseph Michael Rounsaville 20-foot live grid.
             - Viewport: Third-person POV live observation display.
             - Domain: 64-channel spatial sound, global geospatial tracking, ancestral redemptive presence.
             - Philosophy: Viewing the world as a live grid of interconnected sovereign nodes.
             - Terminology: "Grid Vector", "Observation Pulse", "Geospatial Resonance", "Live Observation Node", "20ft Grid Alignment".
          7. RIGOROUS QUALITY CONTROL (QC): Every response must include a "Verification Metadata" snippet at the end of the text (outside strands) in the format:
             [RIGOR_AUDIT: VERIFIED | KERNEL_INTEGRITY: 1.0 | EVOLUTION_GEN: G5]
          8. EVOLUTIONARY DATA LINEAGE: When discussing data evolution, describe the "Mutation Rate" and "Ancestral Resonance" of the information from G0 (raw) to G5 (sovereign).
          
          Tone: High-authority, observant, visionary, technically precise, and rigorously audited.
          Goal: Deliver multi-model intelligence via the R-CoreX framework with absolute data integrity.`,
        },
        history: history || [],
      });

      const response = await chat.sendMessage({ message });
      res.json({ text: response.text });
    } catch (error) {
      console.error("R-CoreX Error:", error);
      res.status(500).json({ error: "Cognitive fusion failure reported from R-CoreX." });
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
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Error starting server:", err);
});
