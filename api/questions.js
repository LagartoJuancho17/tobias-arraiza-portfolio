export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const expectedToken = process.env.QUESTIONS_ADMIN_TOKEN;
  const providedToken =
    req.query?.token ||
    (req.headers.authorization || "").replace(/^Bearer\s+/i, "");

  if (!expectedToken || providedToken !== expectedToken) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    return res.status(200).json({
      configured: false,
      message: "Connect Upstash Redis free tier (UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN) to query aggregated counts.",
      topQuestions: [],
      recent: [],
    });
  }

  try {
    const resp = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["ZREVRANGE", "portfolio:questions:counts", 0, 49, "WITHSCORES"],
        ["LRANGE", "portfolio:questions:recent", 0, 49],
      ]),
    });

    const data = await resp.json();
    const rawCounts = data?.[0]?.result || [];
    const topQuestions = [];
    for (let i = 0; i < rawCounts.length; i += 2) {
      topQuestions.push({
        question: rawCounts[i],
        count: Number(rawCounts[i + 1] || 0),
      });
    }

    const recent = (data?.[1]?.result || []).map((item) => {
      try {
        return JSON.parse(item);
      } catch {
        return { q: item };
      }
    });

    return res.status(200).json({ configured: true, topQuestions, recent });
  } catch (err) {
    return res.status(500).json({ error: err?.message || "Failed to fetch questions" });
  }
}
