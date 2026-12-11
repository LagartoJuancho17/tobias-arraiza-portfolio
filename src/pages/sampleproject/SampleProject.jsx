import { Link, useParams } from "react-router-dom";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

import "./SampleProject.css";

import Transition from "../../components/transition/Transition";

import { projectsData } from "../../data/projects";

const LazyVideo = ({ src, eager = false, width = 1280, height = 720 }) => {
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(eager);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (!prefersReducedMotion && el.readyState >= 2) {
            el.play().catch(() => {});
          }
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldLoad) return;
    if (prefersReducedMotion) {
      el.pause();
    } else {
      el.play().catch(() => {});
    }
  }, [shouldLoad, prefersReducedMotion, src]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      width={width}
      height={height}
      loading={eager ? undefined : "lazy"}
      preload={eager ? "auto" : shouldLoad ? "metadata" : "none"}
      autoPlay={!prefersReducedMotion && shouldLoad}
      loop
      muted
      playsInline
    />
  );
};

const SampleProject = () => {
  const { t, language } = useLanguage();
  const { id } = useParams();
  const lenis = useLenis();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const resetStrickly = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      if (lenis) {
        lenis.scrollTo(0, { immediate: true, force: true, lock: false });
      }
    };

    // Resets both instantly on mount and one frame later just to ensure Lenis registers it
    resetStrickly();
    requestAnimationFrame(resetStrickly);
    const timeout = setTimeout(resetStrickly, 100);

    return () => clearTimeout(timeout);
  }, [id, lenis]);

  const isVideo = (src) => {
    if (typeof src !== "string") return false;
    const videoExtensions = [".mp4", ".mov", ".m4v", ".webm"];
    return videoExtensions.some((ext) => src.toLowerCase().endsWith(ext));
  };

  const renderMedia = (src, alt = "", { eager = false, width = 1280, height = 720 } = {}) => {
    if (isVideo(src)) {
      return <LazyVideo key={src} src={src} eager={eager} width={width} height={height} />;
    }
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? undefined : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
    );
  };

  // Fallback to 'uttil' if no ID is provided or if id is not found
  const projectIndex = projectsData.findIndex((p) => p.id === id);
  const currentProjectIndex = projectIndex !== -1 ? projectIndex : 0;
  const project = projectsData[currentProjectIndex];

  const nextProjectIndex = (currentProjectIndex + 1) % projectsData.length;
  const nextProject = projectsData[nextProjectIndex];

  if (!project) return <div>Project not found</div>;

  return (
    <ReactLenis root>
      <div className="project">
        <div className="container">
          <div className="project-hero-img">
            {renderMedia(project.images.heroVideo || project.images.hero, "Project Hero", {
              eager: true,
              width: 1280,
              height: 720,
            })}
          </div>

          <div className="project-info">
            <div className="col">
              <div className="project-client">
                <p>{t.sampleProject?.client || "Client"} &#x2192; {project.client}</p>
              </div>
              <div className="project-studio">
                <p>{t.sampleProject?.studio || "Studio"} &#x2192; {project.studio}</p>
              </div>
            </div>
            <div className="col">
              <div className="project-year">
                <p>{t.sampleProject?.year || "Year"} &#x2192; {project.year}</p>
              </div>
            </div>
          </div>

          <div className="project-copy">
            <div className="col">
              <h1>
                {project.title[language]}
              </h1>
            </div>

            <div className="col">
              <p>
                {project.description1[language]}
              </p>

              {(project.myRole || project.outcome) && (
                <div className="project-highlights">
                  {project.myRole && (
                    <div className="project-highlight-item">
                      <span className="highlight-label">
                        {language === "es" ? "Mi rol" : "My Role"} &#x2192;
                      </span>
                      <p>{project.myRole[language]}</p>
                    </div>
                  )}
                  {project.outcome && (
                    <div className="project-highlight-item">
                      <span className="highlight-label">
                        {language === "es" ? "Resultado" : "Outcome"} &#x2192;
                      </span>
                      <p>{project.outcome[language]}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="project-sub-info">
                <div className="sub-col">
                  <span>{project.subInfo.branding[language]}</span>
                  <span>{project.subInfo.uiux[language]}</span>
                  <span>{project.subInfo.development[language]}</span>
                </div>

                <div className="sub-col">
                  <span>&#x2192; {t.sampleProject?.fullInfo || "Full Information"}</span>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" style={{textDecoration: 'none', color: 'inherit', marginTop: '10px', display: 'inline-block'}}>
                      <span>&#x2192; {project.linkText ? (project.linkText[language] || project.linkText) : (language === 'es' ? "Visitar Web" : "Visit Website")}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="project-hero-img-2">
            {renderMedia(project.images.hero2)}
          </div>

          <div className="project-copy">
            <div className="col"></div>

            <div className="col">
              <p>
                {project.description2[language]}
              </p>
            </div>
          </div>

          <div className="project-imgs">
            <div className="img">
              {renderMedia(project.images.img1, "", { width: 1500, height: 1200 })}
            </div>

            <div className="img">
              {renderMedia(project.images.img4, "", { width: 1500, height: 1200 })}
            </div>
          </div>
          <div className="project-imgs">
            <div className="img">
              {renderMedia(project.images.img3, "", { width: 1500, height: 1200 })}
            </div>

            <div className="img">
              {renderMedia(project.images.img2, "", { width: 1500, height: 1200 })}
            </div>
          </div>

          <div className="project-hero-img-3">
            {renderMedia(project.images.hero3)}
          </div>

          <div className="next-project-cta">
            <Link to={`/project/${nextProject.id}`}>
              <h1>{t.sampleProject?.nextProject || "Next Project"}</h1>
            </Link>
          </div>
        </div>
      </div>
    </ReactLenis>
  );
};

export default Transition(SampleProject);
