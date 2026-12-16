import { projectsData } from "./projects";
import { archiveProjects } from "./archiveProjects";
import {
  services,
  tecnologiasWeb,
  tecnologiasExtra,
  education,
  experience,
} from "../pages/information/info";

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

/**
 * TIER 1 — Banco de respuestas fijas (US$ 0).
 * Cada vez que veas una pregunta repetida en /api/questions, sumala acá
 * para responderla en 0 ms y sin gastar llamadas a la IA.
 */
export const fixedAnswerBank = [
  {
    id: "hire-me",
    keywords: [
      "contratarias",
      "contratar",
      "por que contratarte",
      "porque contratarte",
      "hire",
      "should i hire",
      "vale la pena",
      "fortalezas",
      "diferencial",
      "destacas",
      "strengths",
      "why you",
    ],
    answer: {
      es: "Sí, especialmente si buscás un perfil híbrido que une diseño visual (Branding, UX/UI) con desarrollo Frontend e interactividad real (React, GSAP, 3D, visión por computadora e IA generativa). Ya trabajé en equipos remotos para EE.UU. (Spin Two) y Colombia (Uttil), además de liderar proyectos propios end-to-end desde la identidad hasta el deploy.",
      en: "Yes—especially if you need a hybrid profile bridging visual design (Branding, UX/UI) with real Frontend development and interactivity (React, GSAP, 3D, computer vision, and generative AI). I've worked remotely for teams in the US (Spin Two) and Colombia (Uttil), while also shipping end-to-end projects from identity to production.",
    },
    citations: [
      { label: { es: "Información & Experiencia", en: "Information & Experience" }, path: "/information" },
      { label: { es: "Drillot Wars (3D Web)", en: "Drillot Wars (3D Web)" }, path: "/project/star-wars-web" },
      { label: { es: "COLAB Streaming", en: "COLAB Streaming" }, path: "/project/colab" },
    ],
  },
  {
    id: "stack",
    keywords: [
      "stack",
      "tecnologias",
      "herramientas",
      "programas",
      "software",
      "sabes usar",
      "lenguajes",
      "frameworks",
      "tools",
      "tech",
      "react",
      "figma",
      "gsap",
      "tailwind",
      "typescript",
    ],
    answer: {
      es: "En desarrollo web trabajo con React, TypeScript, JavaScript, Tailwind CSS y GSAP para animaciones e interactividad. En diseño y producción utilizo Figma, Framer, Illustrator, Photoshop, After Effects, Premiere Pro y Autodesk Maya para modelado 3D.",
      en: "For web development I work with React, TypeScript, JavaScript, Tailwind CSS, and GSAP for motion and interactivity. For design and production I use Figma, Framer, Illustrator, Photoshop, After Effects, Premiere Pro, and Autodesk Maya for 3D modeling.",
    },
    citations: [
      { label: { es: "Información · Tecnologías", en: "Information · Tech Stack" }, path: "/information" },
      { label: { es: "Archivo · Robot 3D (Maya)", en: "Archive · Robot 3D (Maya)" }, path: "/archive" },
    ],
  },
  {
    id: "experience",
    keywords: [
      "experiencia",
      "trabajo",
      "trabajos",
      "cv",
      "resume",
      "empresas",
      "clientes",
      "spin two",
      "uttil",
      "kaha",
      "trayectoria",
      "work history",
      "background",
    ],
    answer: {
      es: "Tengo experiencia remota como Diseñador UX/UI en Spin Two (Texas, EE.UU. · Jun–Ago 2025) creando wireframes, prototipos y UI Kits en Figma; como Desarrollador/Diseñador UX/UI en Uttil (Bogotá, Colombia · Ene–Jun 2025) diseñando la app móvil de alquiler de autos; y en proyectos freelance de branding integral como Gimnasio KAHA, Portela Café y Drillot.",
      en: "I have remote experience as a UX/UI Designer at Spin Two (Texas, USA · Jun–Aug 2025) building wireframes, prototypes, and UI Kits in Figma; as a UX/UI Designer at Uttil (Bogotá, Colombia · Jan–Jun 2025) designing their car rental mobile app; plus freelance brand identity and web projects including KAHA Gym, Portela Café, and Drillot.",
    },
    citations: [
      { label: { es: "Información · Experiencia", en: "Information · Experience" }, path: "/information" },
      { label: { es: "Proyecto Uttil", en: "Uttil Project" }, path: "/project/uttil" },
      { label: { es: "Portela Café", en: "Portela Café" }, path: "/project/portela" },
    ],
  },
  {
    id: "education",
    keywords: [
      "estudios",
      "educacion",
      "universidad",
      "carrera",
      "umai",
      "maimonides",
      "titulo",
      "grado",
      "education",
      "degree",
      "study",
    ],
    answer: {
      es: "Estudio la carrera de Diseño Multimedial en la Universidad Maimónides (UMAI, CABA, Argentina), con graduación prevista para 2027. Mi formación abarca Desarrollo Web Avanzado, UX Research, Animación Digital e Identidad de Marca.",
      en: "I'm pursuing a degree in Multimedia Design at Maimonides University (UMAI, Buenos Aires, Argentina), expected to graduate in 2027. My coursework covers Advanced Web Development, UX Research, Digital Animation, and Brand Identity.",
    },
    citations: [
      { label: { es: "Información · Educación", en: "Information · Education" }, path: "/information" },
      { label: { es: "COLAB Streaming | UMAI", en: "COLAB Streaming | UMAI" }, path: "/project/colab" },
    ],
  },
  {
    id: "teamwork-role",
    keywords: [
      "equipo",
      "como trabajas",
      "mi rol",
      "rol",
      "proceso",
      "metodologia",
      "colaboracion",
      "team",
      "how do you work",
      "workflow",
      "process",
    ],
    answer: {
      es: "En proyectos en equipo suelo asumir la dirección visual, la arquitectura interactiva y el desarrollo o edición clave. Por ejemplo: en COLAB Streaming lideré la dirección visual del sistema de marca, motion y landing; en UMAI Mapping programé la interacción y visuales reactivos; y en Madres de Mayo realicé la edición y montaje narrativo del documental.",
      en: "In team projects I typically take on visual direction, interactive architecture, and core development or post-production. For example: in COLAB Streaming I led the brand system's visual direction, motion, and landing page; in UMAI Mapping I coded the interaction layer and reactive visuals; and in Madres de Mayo I handled editing and narrative assembly.",
    },
    citations: [
      { label: { es: "COLAB Streaming", en: "COLAB Streaming" }, path: "/project/colab" },
      { label: { es: "UMAI - Mapping", en: "UMAI - Mapping" }, path: "/project/mapping" },
      { label: { es: "Madres de Mayo", en: "Madres de Mayo" }, path: "/project/madres-de-mayo" },
    ],
  },
  {
    id: "projects-overview",
    keywords: [
      "proyectos",
      "destacados",
      "mejor proyecto",
      "mejores proyectos",
      "portfolio",
      "que hiciste",
      "muestra",
      "projects",
      "featured",
      "best work",
    ],
    answer: {
      es: "Mis proyectos más recientes abarcan experiencias web 3D interactivas (Nothing Phone 3a Showcase, Drillot Wars, LongBow), un playground de contenido con IA generativa (Drillot Studio), instalaciones físicas con visión por computadora y projection mapping (Post-It Wall Game, UMAI Mapping) e identidades completas de marca (COLAB Streaming, Portela Café, Drillot).",
      en: "My recent work spans interactive 3D web experiences (Nothing Phone 3a Showcase, Drillot Wars, LongBow), a generative AI content playground (Drillot Studio), physical computer-vision & projection mapping installations (Post-It Wall Game, UMAI Mapping), and full brand identities (COLAB Streaming, Portela Café, Drillot).",
    },
    citations: [
      { label: { es: "Ver todos los Proyectos", en: "View all Projects" }, path: "/projects" },
      { label: { es: "Nothing Phone (3a)", en: "Nothing Phone (3a)" }, path: "/project/nothing-phone-3a" },
      { label: { es: "Post-It Wall Game", en: "Post-It Wall Game" }, path: "/project/post-it-wall-game" },
    ],
  },
  {
    id: "contact-availability",
    keywords: [
      "contacto",
      "contactar",
      "mail",
      "email",
      "correo",
      "telefono",
      "whatsapp",
      "disponible",
      "disponibilidad",
      "remoto",
      "donde vive",
      "de donde sos",
      "donde sos",
      "pais",
      "nacionalidad",
      "argentina",
      "buenos aires",
      "ubicacion",
      "contact",
      "reach",
      "availability",
      "location",
      "country",
      "where are you from",
    ],
    answer: {
      es: "Estoy basado en CABA, Argentina, y trabajo tanto de forma remota (ya trabajé con equipos en EE.UU. y Colombia) como en proyectos freelance. Podés escribirme a tobiasarraiza17@gmail.com o por teléfono/WhatsApp al +54 9 11 38032652.",
      en: "I'm based in Buenos Aires, Argentina, and work both remotely (with past teams in the US and Colombia) and on freelance engagements. You can reach me at tobiasarraiza17@gmail.com or via phone/WhatsApp at +54 9 11 38032652.",
    },
    citations: [
      { label: { es: "Información", en: "Information" }, path: "/information" },
      { label: { es: "Inicio · Links de contacto", en: "Home · Contact links" }, path: "/" },
    ],
  },
  {
    id: "ai-3d-interactive",
    keywords: [
      "ia",
      "inteligencia artificial",
      "3d",
      "maya",
      "three",
      "mapping",
      "vision por computadora",
      "interactivo",
      "ai",
      "generative",
      "interactive",
    ],
    answer: {
      es: "Sí, exploro activamente IA generativa, 3D e interacción física: creé Drillot Studio (playground web de imagen y video con IA), experiencias 3D en navegador como Nothing Phone (3a) y Drillot Wars (incluso con control por mano mediante cámara), instalaciones de projection mapping como Post-It Wall Game y modelado 3D en Autodesk Maya.",
      en: "Yes—I actively work with generative AI, 3D, and physical interaction: I built Drillot Studio (an AI image & video playground), browser-based 3D showcases like Nothing Phone (3a) and Drillot Wars (including camera hand-tracking), projection mapping games like Post-It Wall Game, and 3D character modeling in Autodesk Maya.",
    },
    citations: [
      { label: { es: "Drillot Studio (IA)", en: "Drillot Studio (AI)" }, path: "/project/drillot-ai-studio" },
      { label: { es: "Nothing Phone (3a)", en: "Nothing Phone (3a)" }, path: "/project/nothing-phone-3a" },
      { label: { es: "Post-It Wall Game", en: "Post-It Wall Game" }, path: "/project/post-it-wall-game" },
    ],
  },
];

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
 * TIER 1 MATCHER — Matches recruiter questions against the fixed bank ($0).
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
        // Multi-word phrase matches weigh more than single words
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
 * TIER 2 MATCHER — Searches actual project & archive data directly ($0).
 * Catches specific questions like "contame de Portela", "qué es Pokedle", "qué hiciste en LongBow".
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

  // Check projectsData
  let bestProject = null;
  let bestScore = 0;

  for (const p of projectsData) {
    const haystack = normalizeText(
      [
        p.id,
        p.client,
        p.role,
        p.category,
        p.title?.es,
        p.title?.en,
        p.description1?.es,
        p.description1?.en,
        p.myRole?.es,
        p.myRole?.en,
      ]
        .filter(Boolean)
        .join(" ")
    );
    const titleStr = normalizeText(`${p.id} ${p.client} ${p.title?.es || ""} ${p.title?.en || ""}`);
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
    const title = bestProject.title?.[language] || bestProject.client;
    const desc = bestProject.description1?.[language] || "";
    const roleLine = bestProject.myRole?.[language]
      ? language === "es"
        ? ` Mi rol: ${bestProject.myRole.es}`
        : ` My role: ${bestProject.myRole.en}`
      : "";
    const outcomeLine = bestProject.outcome?.[language]
      ? language === "es"
        ? ` Resultado: ${bestProject.outcome.es}`
        : ` Outcome: ${bestProject.outcome.en}`
      : "";

    return {
      answer: `${title} (${bestProject.year}) — ${desc}${roleLine}${outcomeLine}`,
      citations: [
        { label: bestProject.client || title, path: `/project/${bestProject.id}` },
        { label: language === "es" ? "Todos los Proyectos" : "All Projects", path: "/projects" },
      ],
      source: "portfolio",
      matchedId: `project:${bestProject.id}`,
    };
  }

  // Check archiveProjects
  for (const a of archiveProjects) {
    const titleStr = normalizeText(`${a.id} ${a.name} ${a.category?.es || ""} ${a.category?.en || ""}`);
    if (tokens.some((tok) => titleStr.includes(tok))) {
      const desc = a.description?.[language] || a.description?.es || "";
      return {
        answer: `${a.name} (${a.category?.[language] || a.category?.es}) — ${desc}`,
        citations: [{ label: language === "es" ? `Archivo · ${a.name}` : `Archive · ${a.name}`, path: "/archive" }],
        source: "portfolio",
        matchedId: `archive:${a.id}`,
      };
    }
  }

  return null;
}

/**
 * Compact structured context sent to the optional free-tier AI endpoint (/api/ask).
 */
export function buildPortfolioContext() {
  return {
    profile: {
      name: "Tobias Arraiza",
      role: "Multimedia Designer & Creative Frontend Developer",
      location: "Buenos Aires (CABA), Argentina",
      email: "tobiasarraiza17@gmail.com",
      phone: "+54 9 11 38032652",
      services: services.map((s) => s.text),
      webTech: tecnologiasWeb.map((t) => t.text),
      designTech: tecnologiasExtra.map((t) => t.text),
      education: education.map((e) => `${e.title.es} - ${e.role.es} (${e.date.es})`),
      experience: experience.map((e) => `${e.title.es} | ${e.role.es} (${e.date.es}): ${e.details.map((d) => d.es).join(" ")}`),
    },
    projects: projectsData.map((p) => ({
      id: p.id,
      path: `/project/${p.id}`,
      client: p.client,
      year: p.year,
      category: p.category,
      role: p.role,
      title: p.title?.es,
      summary: p.description1?.es,
      myRole: p.myRole?.es || null,
      outcome: p.outcome?.es || null,
      link: p.link || null,
    })),
    archive: archiveProjects.map((a) => ({
      id: a.id,
      path: "/archive",
      name: a.name,
      category: a.category?.es,
      description: a.description?.es,
    })),
  };
}
