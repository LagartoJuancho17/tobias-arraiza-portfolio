import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import "./Navbar.css";

import ArticleImg1 from "../../assets/nav/article-1.webp";
import ArticleImg2 from "../../assets/nav/article-2.webp";

const Navbar = () => {
  const [isActive, setIsActive] = useState(false);
  const { t, language, toggleLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const container = useRef();
  const tl = useRef();
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useGSAP(
    () => {
      gsap.set(".menu-link-item-holder", { y: 75 });

      tl.current = gsap
        .timeline({ paused: true })
        .set(".menu-overlay", { pointerEvents: "all" })
        .to(".menu-overlay", {
          duration: 1.25,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "power4.inOut",
        })
        .to(".menu-link-item-holder", {
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power4.inOut",
          delay: -0.75,
        });
    },
    { scope: container }
  );

  useEffect(() => {
    if (isMenuOpen) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
  }, [isMenuOpen]);

  const navLinks = [
    {
      label: t.navbar.home,
      url: "/",
    },
    {
      label: t.navbar.projects,
      url: "/projects",
    },
    {
      label: t.navbar.archive,
      url: "/archive",
    },
    {
      label: t.navbar.information,
      url: "/information",
    },
  ];

  const articleItems = [
    {
      url: "https://de-pan-cia.vercel.app/",
      title: "De Pan Cia",
      subTitle: "Web Design in progress ",
      img: ArticleImg1,
    },
    {
      url: "https://drillot.vercel.app/",
      title: "Drillot Web",
      subTitle: "Web Design in progress ",
      img: ArticleImg2,
    },
  ];

  const handleArticleClick = () => {
    setIsActive(true);
  };

  const handleShowLessClick = (event) => {
    event.stopPropagation();
    setIsActive(false);
  };

  return (
    <div className="navbar" ref={container}>
      <div className="menu-overlay">
        <div className="menu-bar">
          <div className="menu-logo">
            <Link to="/">Tobias Arraiza</Link>
          </div>
          <div className="menu-close" onClick={toggleMenu}>
            <p>Close</p>
          </div>
        </div>
        <div className="menu-close-icon" onClick={toggleMenu}>
          <p>&#x2715;</p>
        </div>
        <div className="menu-copy">
          <div className="menu-links">
            {navLinks.map((link, index) => {
              const isActivePath =
                link.url === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(link.url);

              return (
                <div className="menu-link-item" key={index}>
                  <div className="menu-link-item-holder" onClick={toggleMenu}>
                    <Link to={link.url} className={`menu-link ${isActivePath ? "active-menu" : ""}`}>
                      {link.label}
                    </Link>
                  </div>
                </div>
              );
            })}
            <div className="menu-link-item">
              <div className="menu-link-item-holder" style={{ display: "flex", gap: "20px" }}>
                <span onClick={() => { toggleLanguage("es"); toggleMenu(); }} style={{ opacity: language === "es" ? 1 : 0.5, cursor: "pointer" }}>Español</span>
                <span onClick={() => { toggleLanguage("en"); toggleMenu(); }} style={{ opacity: language === "en" ? 1 : 0.5, cursor: "pointer" }}>English</span>
              </div>
            </div>
          </div>
          <div className="menu-info">
            <div className="menu-info-col">
              <a href="https://www.instagram.com/tobiasarraiza_/" target="_blank" rel="noopener noreferrer">Instagram &#8599;</a>
              <a href="https://www.linkedin.com/in/tobias-arraiza/" target="_blank" rel="noopener noreferrer">LinkedIn &#8599;</a>
              <a href="https://www.behance.net/tobiasarraiza17" target="_blank" rel="noopener noreferrer">Behance &#8599;</a>
            </div>
            <div className="menu-info-col">
              <a href="mailto:tobiasarraiza17@gmail.com">tobiasarraiza17@gmail.com</a>
              <a href="tel:+5491138032652">+54 9 11 38032652</a>
            </div>
          </div>
        </div>
        <div className="menu-preview">
          <p>View Showreel</p>
        </div>
      </div>

      <div className="nav-logo">
        <Link to="/">Tobias Arraiza</Link>
      </div>

      <div className="mobile-controls">
        <div className="mobile-lang">
          <span className={language === 'es' ? 'active' : ''} onClick={() => toggleLanguage('es')} style={{ opacity: language === 'es' ? 1 : 0.5 }}>ES</span>
          <span style={{ opacity: 0.3, margin: "0 6px" }}>/</span>
          <span className={language === 'en' ? 'active' : ''} onClick={() => toggleLanguage('en')} style={{ opacity: language === 'en' ? 1 : 0.5 }}>EN</span>
        </div>
        <div className="menu-open" onClick={toggleMenu}>
          <p>Menu</p>
        </div>
      </div>

      <div className="nav-links">
        {navLinks.map((link, index) => {
          const isActivePath =
            link.url === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(link.url);

          return (
            <div className={`nav-link ${isActivePath ? "active-nav" : ""}`} key={index}>
              <Link to={link.url}>{link.label}</Link>
            </div>
          );
        })}
        <div className="nav-link lenguage" onClick={() => toggleLanguage("es")} style={{ cursor: "pointer", opacity: language === "es" ? 1 : 0.5 }}>
          <span>Español</span>
        </div>
        <div className="nav-link lenguage" onClick={() => toggleLanguage("en")} style={{ cursor: "pointer", opacity: language === "en" ? 1 : 0.5 }}>
          <span>English</span>
        </div>
      </div>

      {location.pathname === "/" && (
        <div
          className={`nav-external-links ${isActive ? "active" : ""}`}
          onClick={handleArticleClick}
        >
          <div className="news-header">
            <p>{t.navbar.news}</p>
          </div>
          {articleItems.map((item, index) => (
            <div
              className="article-item"
              id={`article-item-${index + 1}`}
              key={index}
            >
              <Link to={item.url}>
                <div className="article-item-img">
                  <img
                    src={item.img}
                    alt={`Article Img ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                </div>
                <div className="article-item-content">
                  <p id="article-item-name">{item.title}</p>
                  <p id="article-item-copy">{item.subTitle}</p>
                </div>
              </Link>
            </div>
          ))}

          <div className="toggle-articles" onClick={handleShowLessClick}>
            <button className="btn">{t.navbar.showLess}</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
