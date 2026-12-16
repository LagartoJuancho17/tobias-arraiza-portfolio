import fs from "node:fs";
import { recordAnonymousQuestion } from "./log-question.js";

const knowledge = JSON.parse(
  fs.readFileSync(new URL("../src/data/tobiasKnowledge.json", import.meta.url), "utf8")
);
const SERVER_CONTEXT = {
  profile: knowledge.profile,
  projects: knowledge.projects,
  archive: knowledge.archive,
};

const VALID_STATIC_PATHS = new Set(["/", "/projects", "/archive", "/information"]);

function sanitizeCitations(citations, validProjectPaths) {
  if (!Array.isArray(citations)) return [];
  return citations
    .filter((c) => c && typeof c.label === "string" && typeof c.path === "string")
    .filter((c) => VALID_STATIC_PATHS.has(c.path) || validProjectPaths.has(c.path))
    .slice(0, 3);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { question, language = "es" } = req.body || {};
  if (!question || typeof question !== "string" || !question.trim()) {
    return res.status(400).json({ error: "Missing question" });
  }

  const trimmedQuestion = question.trim().slice(0, 300);
  const lang = language === "en" ? "en" : "es";

  // Log anonymously regardless of whether AI key is present
  await recordAnonymousQuestion({ question: trimmedQuestion, lang, source: "ai" });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ fallback: true, reason: "no_key" });
  }

  const validProjectPaths = new Set(
    (SERVER_CONTEXT.projects || []).map((p) => p.path).filter(Boolean)
  );

  const systemPrompt =
    lang === "es"
      ? `Respondé SIEMPRE en primera persona como si fueras Tobias Arraiza (diseñador multimedial y desarrollador frontend creativo). Sé conciso, honesto y profesional en español (máximo 3-4 oraciones) usando ÚNICAMENTE la información del JSON del portfolio provisto. Si te preguntan si te contratarían, respondé con argumentos concretos basados en tus proyectos, rol y experiencia. Devolvé SIEMPRE un JSON válido con el formato {"answer": "texto", "citations": [{"label": "Nombre de sección o proyecto", "path": "/ruta"}]}. Usá solo rutas reales del JSON (/, /projects, /archive, /information, o /project/<id>).`
      : `ALWAYS respond in first person as Tobias Arraiza (multimedia designer & creative frontend developer). Answer concisely, honestly, and professionally in English (max 3-4 sentences) using ONLY the provided portfolio JSON. If asked whether to hire you, give concrete reasons grounded in your projects, roles, and experience. ALWAYS return valid JSON with the shape {"answer": "text", "citations": [{"label": "Section or project name", "path": "/route"}]}. Only use real routes from the JSON (/, /projects, /archive, /information, or /project/<id>).`;

  const modelsToTry = [
    process.env.GEMINI_MODEL || "gemini-2.5-flash-lite",
    "gemini-2.5-flash",
    "gemini-2.0-flash",
  ];

  let lastReason = "unknown";

  for (const model of [...new Set(modelsToTry)]) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `${systemPrompt}\n\nPORTFOLIO_DATA:\n${JSON.stringify(SERVER_CONTEXT)}\n\nQUESTION:\n${trimmedQuestion}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 320,
            responseMimeType: "application/json",
          },
        }),
      });

      if (!response.ok) {
        const errBody = await response.text().catch(() => "");
        lastReason = `http_${response.status}_${model}`;
        console.error("[api/ask] Gemini error:", model, response.status, errBody.slice(0, 200));
        if (response.status === 401 || response.status === 403) break;
        continue;
      }

      const data = await response.json();
      const rawText = (data?.candidates?.[0]?.content?.parts?.[0]?.text || "")
        .replace(/^```json\s*/i, "")
        .replace(/```\s*$/i, "")
        .trim();
      const parsed = JSON.parse(rawText);

      if (!parsed?.answer) {
        lastReason = `empty_answer_${model}`;
        continue;
      }

      return res.status(200).json({
        answer: String(parsed.answer),
        citations: sanitizeCitations(parsed.citations, validProjectPaths),
        source: "ai",
      });
    } catch (err) {
      lastReason = `exception_${model}`;
      console.error("[api/ask] exception:", model, err?.message || err);
    }
  }

  return res.status(200).json({ fallback: true, reason: lastReason });
}
