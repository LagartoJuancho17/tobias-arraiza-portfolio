import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import {
  matchFixedBank,
  matchPortfolioData,
  buildPortfolioContext,
  starterQuestions,
} from "../../data/assistantBank";
import "./PortfolioAssistant.css";

const PortfolioAssistant = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isLoading]);

  const logAnonymous = (question, source, matchedId = null) => {
    fetch("/api/log-question", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, lang: language, source, matchedId }),
    }).catch(() => {});
  };

  const handleAsk = async (rawQuestion) => {
    const question = (rawQuestion ?? input).trim();
    if (!question || isLoading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: question }]);

    // Tier 1: Fixed recruiter answer bank ($0, instant)
    const bankHit = matchFixedBank(question, language);
    if (bankHit) {
      logAnonymous(question, "bank", bankHit.matchedId);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: bankHit.answer,
          citations: bankHit.citations,
          source: "bank",
        },
      ]);
      return;
    }

    // Tier 2: Direct local portfolio/project search ($0, instant)
    const dataHit = matchPortfolioData(question, language);
    if (dataHit) {
      logAnonymous(question, "portfolio", dataHit.matchedId);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: dataHit.answer,
          citations: dataHit.citations,
          source: "portfolio",
        },
      ]);
      return;
    }

    // Tier 3: Free-tier AI fallback via /api/ask (also logs anonymously server-side)
    setIsLoading(true);
    try {
      const resp = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          language,
          context: buildPortfolioContext(),
        }),
      });
      const data = await resp.json();

      if (data?.answer && !data.fallback) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text: data.answer,
            citations: data.citations || [],
            source: "ai",
          },
        ]);
        return;
      }
    } catch {
      // Fall through to graceful local response below
    } finally {
      setIsLoading(false);
    }

    // Graceful $0 fallback when AI key is not configured or rate-limited
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text:
          language === "es"
            ? "No encontré una respuesta exacta en el banco fijo para eso, pero podés explorar el detalle completo de los proyectos, su stack y experiencia en estas secciones — o preguntarme por un proyecto puntual (como Drillot Wars, COLAB, Post-It Wall o Nothing Phone)."
            : "I didn't find an exact match in the fixed answer bank for that, but you can explore the full project case studies, tech stack, and experience in these sections — or ask me about a specific project (like Drillot Wars, COLAB, Post-It Wall, or Nothing Phone).",
        citations: [
          { label: language === "es" ? "Proyectos" : "Projects", path: "/projects" },
          { label: language === "es" ? "Información" : "Information", path: "/information" },
          { label: language === "es" ? "Archivo" : "Archive", path: "/archive" },
        ],
        source: "bank",
      },
    ]);
  };

  const handleCitationClick = (path) => {
    navigate(path);
    if (window.innerWidth <= 900) {
      setIsOpen(false);
    }
  };

  const starters = starterQuestions[language] || starterQuestions.es;

  return (
    <div className="assistant-root">
      {isOpen && (
        <div className="assistant-panel" data-lenis-prevent="true">
          <div className="assistant-header">
            <div className="assistant-header-title">
              <span className="assistant-dot" />
              <div>
                <p className="assistant-name">
                  {language === "es" ? "Preguntale al portfolio" : "Ask my portfolio"}
                </p>
                <p className="assistant-sub">
                  {language === "es"
                    ? "Responde citando secciones reales del sitio"
                    : "Answers citing real sections of the site"}
                </p>
              </div>
            </div>
            <button
              type="button"
              className="assistant-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              ✕
            </button>
          </div>

          <div className="assistant-messages">
            {messages.length === 0 && (
              <div className="assistant-welcome">
                <p className="assistant-welcome-text">
                  {language === "es"
                    ? "Preguntame lo que quieras sobre mí: proyectos, stack, cómo trabajo o si me contratarías."
                    : "Ask me anything about me: projects, tech stack, how I work, or whether you should hire me."}
                </p>
                <div className="assistant-starters">
                  {starters.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="assistant-chip"
                      onClick={() => handleAsk(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, idx) => (
              <div key={idx} className={`assistant-msg assistant-msg-${msg.role}`}>
                <p className="assistant-msg-text">{msg.text}</p>
                {msg.citations && msg.citations.length > 0 && (
                  <div className="assistant-citations">
                    {msg.citations.map((c, i) => (
                      <button
                        key={`${c.path}-${i}`}
                        type="button"
                        className="assistant-citation-btn"
                        onClick={() => handleCitationClick(c.path)}
                      >
                        &#x2192; {c.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="assistant-msg assistant-msg-assistant">
                <p className="assistant-msg-text assistant-typing">
                  {language === "es" ? "Buscando en el portfolio..." : "Searching portfolio..."}
                </p>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            className="assistant-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
          >
            <input
              type="text"
              className="assistant-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                language === "es"
                  ? "Ej: ¿Por qué te contrataría?"
                  : "e.g. Why should I hire you?"
              }
              maxLength={300}
            />
            <button type="submit" className="assistant-send" disabled={isLoading || !input.trim()}>
              &#x2192;
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className={`assistant-fab ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen((v) => !v)}
        aria-label={language === "es" ? "Abrir asistente del portfolio" : "Open portfolio assistant"}
      >
        <span className="assistant-dot" />
        <span>{language === "es" ? "Preguntame" : "Ask AI"}</span>
      </button>
    </div>
  );
};

export default PortfolioAssistant;
