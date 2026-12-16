function normalizeQuestion(str = "") {
  return String(str)
    .trim()
    .slice(0, 160)
    .toLowerCase()
    .replace(/\s+/g, " ");
}

export async function recordAnonymousQuestion({ question, lang = "es", source = "bank", matchedId = null }) {
  const normalized = normalizeQuestion(question);
  if (!normalized || normalized.length < 2) return { stored: false };

  const entry = {
    q: normalized,
    lang: lang === "en" ? "en" : "es",
    source,
    matchedId,
    ts: new Date().toISOString(),
  };

  // Always emit anonymous structured log (visible in Vercel Function Logs for free)
  console.log("[portfolio-question]", JSON.stringify(entry));

  // Optional free persistence via Upstash Redis REST API (free tier: 10k cmds/day)
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    return { stored: "logs-only" };
  }

  try {
    await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["ZINCRBY", "portfolio:questions:counts", 1, normalized],
        ["LPUSH", "portfolio:questions:recent", JSON.stringify(entry)],
        ["LTRIM", "portfolio:questions:recent", 0, 199],
      ]),
    });
    return { stored: "upstash" };
  } catch (err) {
    console.error("[portfolio-question] upstash error:", err?.message || err);
    return { stored: "logs-only" };
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { question, lang, source, matchedId } = req.body || {};
  if (!question || typeof question !== "string") {
    return res.status(400).json({ error: "Missing question" });
  }

  const result = await recordAnonymousQuestion({ question, lang, source, matchedId });
  return res.status(200).json({ ok: true, ...result });
}
