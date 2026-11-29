import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Please add your API key in Settings > Secrets."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  let raw = err instanceof Error ? err.message : String(err);
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.error?.message) {
      raw = String(parsed.error.message);
    }
  } catch {
    // Keep raw message if not JSON
  }

  if (raw.includes("GEMINI_API_KEY is not configured")) {
    return { status: 500, message: raw };
  }
  if (raw.includes("API_KEY_INVALID") || raw.includes("PERMISSION_DENIED")) {
    return {
      status: 403,
      message:
        "Gemini API access was denied. Please check your GEMINI_API_KEY in the Settings > Secrets panel.",
    };
  }
  if (raw.includes("RESOURCE_EXHAUSTED") || raw.includes("429")) {
    return {
      status: 429,
      message:
        "Rate limit reached on the Gemini API. Please wait a moment and try again.",
    };
  }
  if (raw.includes("503") || raw.includes("high demand") || raw.includes("UNAVAILABLE")) {
    return {
      status: 503,
      message:
        "Gemini is temporarily busy right now. Please click Generate again in a few seconds.",
    };
  }
  return {
    status: 500,
    message: raw || "Failed to generate ideas from Gemini.",
  };
}

async function withRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient =
        msg.includes("503") ||
        msg.includes("UNAVAILABLE") ||
        msg.includes("high demand");
      if (!isTransient || attempt === retries) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
    }
  }
  throw lastErr;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.post("/api/ideas/spark", async (req, res) => {
    try {
      const {
        arena = "Any Arena",
        scope = "Weekend Build",
        medium = "",
        tension = "",
        constraint = "",
        seed = "",
        observationPrompt = "",
        observationAnswer = "",
      } = req.body ?? {};

      const ai = getGeminiClient();

      const isObservationMode = Boolean(observationAnswer && String(observationAnswer).trim());

      const userBrief = isObservationMode
        ? [
            `The user feels completely blank and answered one simple everyday observation prompt:`,
            `Prompt asked: "${String(observationPrompt).slice(0, 200)}"`,
            `User's raw answer: "${String(observationAnswer).slice(0, 300)}"`,
            `Creative arena preference: ${String(arena).slice(0, 80)}`,
            `Desired scope / ambition: ${String(scope).slice(0, 80)}`,
            `Turn this ordinary real-life detail into 3 unexpected, concrete, high-craft ideas that do NOT feel like generic clichés.`,
          ].join("\n")
        : [
            `Generate 3 distinct, concrete, original ideas by colliding these three creative lenses:`,
            `- Format / Medium: ${String(medium).slice(0, 180)}`,
            `- Human Tension / Need: ${String(tension).slice(0, 180)}`,
            `- Creative Constraint: ${String(constraint).slice(0, 180)}`,
            `- Arena: ${String(arena).slice(0, 80)}`,
            `- Scope / Ambition: ${String(scope).slice(0, 80)}`,
            seed && String(seed).trim()
              ? `- Optional personal seed word/theme: "${String(seed).trim().slice(0, 120)}"`
              : `- Optional seed: None provided (the user has zero ideas right now, so surprise them).`,
          ].join("\n");

      const systemInstruction = `You are a brilliant creative director and product/story strategist helping someone who currently has zero ideas.
Rules:
1. Never produce generic AI clichés (no "AI-powered productivity dashboard", no "Uber for X", no vague "community platform", no hollow buzzwords).
2. Each of the 3 ideas must feel sharply specific, tactile, human, and immediately buildable or writable.
3. Keep each idea distinct in angle:
   - Idea 1: Grounded & immediately practical
   - Idea 2: Emotionally resonant or culturally clever
   - Idea 3: Playful, left-field, or wonderfully weird
4. Every "firstStep" must be something a real person can do in 15 minutes right now with zero budget.
5. Keep language crisp, concrete, and free of hype.`;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents: userBrief,
          config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: {
                    type: Type.STRING,
                    description: "Short, memorable, concrete title (3 to 7 words).",
                  },
                  arena: {
                    type: Type.STRING,
                    description: "Category such as Apps & Tools, Stories & Worlds, Content & Video, Design & Rituals, or Side Projects.",
                  },
                  scope: {
                    type: Type.STRING,
                    description: "Practical effort scope such as 1-Hour Sketch, Weekend Build, or Deep Project.",
                  },
                  hook: {
                    type: Type.STRING,
                    description: "One clear, compelling sentence explaining exactly what it is and how it works.",
                  },
                  insight: {
                    type: Type.STRING,
                    description: "One or two sentences explaining the subtle human truth or why this idea hits.",
                  },
                  firstStep: {
                    type: Type.STRING,
                    description: "One concrete action the user can take in the next 15 minutes to begin.",
                  },
                  wilderTwist: {
                    type: Type.STRING,
                    description: "One unexpected way to push this concept 10x further or make it unforgettable.",
                  },
                },
                required: [
                  "title",
                  "arena",
                  "scope",
                  "hook",
                  "insight",
                  "firstStep",
                  "wilderTwist",
                ],
              },
            },
          },
        })
      );

      const rawText = (response.text ?? "[]").trim();
      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed)) {
        return res.status(502).json({ error: "Unexpected response shape from Gemini." });
      }

      const ideas = parsed.slice(0, 3).map((item, idx) => ({
        id: `spark_${Date.now()}_${idx}`,
        title: String(item.title ?? "Untitled Spark"),
        arena: String(item.arena ?? arena),
        scope: String(item.scope ?? scope),
        hook: String(item.hook ?? ""),
        insight: String(item.insight ?? ""),
        firstStep: String(item.firstStep ?? ""),
        wilderTwist: String(item.wilderTwist ?? ""),
        lenses: isObservationMode
          ? [String(observationAnswer).trim()]
          : [medium, tension, constraint].filter(Boolean),
        createdAt: new Date().toISOString(),
      }));

      return res.json({ ideas });
    } catch (err) {
      const { status, message } = formatGeminiError(err);
      return res.status(status).json({ error: message });
    }
  });

  app.post("/api/ideas/mutate", async (req, res) => {
    try {
      const { idea, mutation = "smaller", customAngle = "" } = req.body ?? {};
      if (!idea || !idea.title || !idea.hook) {
        return res.status(400).json({ error: "An idea object with title and hook is required." });
      }

      const ai = getGeminiClient();

      const mutationDirections: Record<string, string> = {
        smaller:
          "Shrink this idea down so a single person could ship or test a real working version in 48 hours with zero money.",
        invert:
          "Flip the core assumption upside down. What happens if the user, format, or incentive is the exact opposite?",
        weirder:
          "Push this into unforgettable, slightly absurd, cult-favorite territory without losing a clear core mechanic.",
        stress_test:
          "Be an honest, constructive editor: identify the #1 reason people might ignore this, then propose a sharper fix.",
        action_plan:
          "Break this down into a calm, concrete 3-step first-hour execution checklist so there is zero overwhelm.",
        custom: `Apply this custom creative direction: "${String(customAngle).slice(0, 200)}"`,
      };

      const direction =
        mutationDirections[String(mutation)] ?? mutationDirections.smaller;

      const prompt = `Original Idea:
Title: ${String(idea.title)}
Arena: ${String(idea.arena ?? "")}
Hook: ${String(idea.hook)}
Insight: ${String(idea.insight ?? "")}
First Step: ${String(idea.firstStep ?? "")}

Mutation Requested:
${direction}`;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents: prompt,
          config: {
            systemInstruction:
              "You are a sharp, practical creative collaborator mutating an existing idea into a stronger, clearer, or bolder version. Keep copy concise, vivid, and actionable.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                mutationLabel: {
                  type: Type.STRING,
                  description: "Short 2-4 word label describing the transformation.",
                },
                title: {
                  type: Type.STRING,
                  description: "Refined or transformed title.",
                },
                hook: {
                  type: Type.STRING,
                  description: "Crisp 1-sentence pitch of the mutated version.",
                },
                insight: {
                  type: Type.STRING,
                  description: "Why this variation works better or hits differently.",
                },
                firstStep: {
                  type: Type.STRING,
                  description: "Immediate 15-minute starting action.",
                },
                nextSteps: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Exactly 3 concrete, sequential next steps or stress-test takeaways.",
                },
                critiqueOrTwist: {
                  type: Type.STRING,
                  description: "One sharp editorial observation, risk, or bonus twist.",
                },
              },
              required: [
                "mutationLabel",
                "title",
                "hook",
                "insight",
                "firstStep",
                "nextSteps",
                "critiqueOrTwist",
              ],
            },
          },
        })
      );

      const rawText = (response.text ?? "{}").trim();
      const parsed = JSON.parse(rawText);

      return res.json({
        result: {
          mutationLabel: String(parsed.mutationLabel ?? "Remixed Concept"),
          title: String(parsed.title ?? idea.title),
          hook: String(parsed.hook ?? idea.hook),
          insight: String(parsed.insight ?? ""),
          firstStep: String(parsed.firstStep ?? ""),
          nextSteps: Array.isArray(parsed.nextSteps)
            ? parsed.nextSteps.map(String).slice(0, 4)
            : [],
          critiqueOrTwist: String(parsed.critiqueOrTwist ?? ""),
        },
      });
    } catch (err) {
      const { status, message } = formatGeminiError(err);
      return res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Sparkfoundry listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
