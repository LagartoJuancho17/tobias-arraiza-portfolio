import knowledge from "./tobiasKnowledge.json";

/**
 * Normalize text for accent-insensitive, punctuation-free matching.
 */
export function normalizeText(str = "") {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export const fixedAnswerBank = knowledge.fixedFaq;

export const starterQuestions = {
  es: [
    "¿Por qué te contrataría?",
    "¿Cuál es tu stack?",
    "¿Cómo trabajás en equipo?",
    "Contame tus proyectos destacados",
  ],
  en: [
    "Why should I hire you?",
    "What is your tech stack?",
    "How do you work in a team?",
    "Show me featured projects",
  ],
};

/**
 * TIER 1 MATCHER — Matches recruiter questions against fixedFaq in tobiasKnowledge.json ($0).
 * Uses whole-word / phrase boundary matching so short keywords like "ai" or "ia"
 * never false-match inside words like "pais" or "experiencia".
 */
export function matchFixedBank(question, language = "es") {
  const q = normalizeText(question);
  if (!q) return null;

  const paddedQ = ` ${q} `;
  let best = null;
  let bestScore = 0;

  for (const entry of fixedAnswerBank) {
    let score = 0;
    for (const kw of entry.keywords) {
      const nkw = normalizeText(kw);
      if (paddedQ.includes(` ${nkw} `)) {
        score += nkw.includes(" ") ? 3 : 1.5;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore >= 1.5) {
    return {
      answer: best.answer[language] || best.answer.es,
      citations: best.citations.map((c) => ({
        label: c.label[language] || c.label.es,
        path: c.path,
      })),
      source: "bank",
      matchedId: best.id,
    };
  }

  return null;
}

/**
 * TIER 2 MATCHER — Searches projects & archive in tobiasKnowledge.json directly ($0).
 */
export function matchPortfolioData(question, language = "es") {
  const q = normalizeText(question);
  if (!q) return null;

  const stopWords = new Set([
    "que", "como", "cual", "sobre", "para", "con", "los", "las", "del", "una", "uno",
    "por", "donde", "quien", "contame", "decime", "hablame", "proyecto", "proyectos",
    "what", "how", "about", "tell", "project", "projects", "the", "and", "for", "with", "you", "your",
  ]);
  const tokens = q.split(" ").filter((t) => t.length >= 3 && !stopWords.has(t));
  if (tokens.length === 0) return null;

  let bestProject = null;
  let bestScore = 0;

  for (const p of knowledge.projects) {
    const haystack = normalizeText(
      [p.id, p.client, p.category, p.title, p.summary, p.myRole, p.outcome]
        .filter(Boolean)
        .join(" ")
    );
    const titleStr = normalizeText(`${p.id} ${p.client} ${p.title || ""}`);
    let score = 0;
    for (const tok of tokens) {
      if (titleStr.includes(tok)) score += 4;
      else if (haystack.includes(tok)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestProject = p;
    }
  }

  if (bestProject && bestScore >= 4) {
    const roleLine = bestProject.myRole
      ? language === "es"
        ? ` Mi rol: ${bestProject.myRole}`
        : ` My role: ${bestProject.myRole}`
      : "";
    const outcomeLine = bestProject.outcome
      ? language === "es"
        ? ` Resultado: ${bestProject.outcome}`
        : ` Outcome: ${bestProject.outcome}`
      : "";

    return {
      answer: `${bestProject.title} (${bestProject.year}) — ${bestProject.summary}${roleLine}${outcomeLine}`,
      citations: [
        { label: bestProject.client || bestProject.title, path: bestProject.path },
        { label: language === "es" ? "Todos los Proyectos" : "All Projects", path: "/projects" },
      ],
      source: "portfolio",
      matchedId: `project:${bestProject.id}`,
    };
  }

  for (const a of knowledge.archive) {
    const titleStr = normalizeText(`${a.id} ${a.name} ${a.category || ""}`);
    if (tokens.some((tok) => titleStr.includes(tok))) {
      return {
        answer: `${a.name} (${a.category}) — ${a.description}`,
        citations: [
          {
            label: language === "es" ? `Archivo · ${a.name}` : `Archive · ${a.name}`,
            path: "/archive",
          },
        ],
        source: "portfolio",
        matchedId: `archive:${a.id}`,
      };
    }
  }

  return null;
}
