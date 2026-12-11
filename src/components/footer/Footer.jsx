import "./Footer.css";

const Footer = ({ isStatic = false }) => {
  return (
    <div className={`footer ${isStatic ? "footer-static" : ""}`}>
      <div className="footer-col">
        <div className="footer-sub-col">
          <div className="footer-link">
            <a href="mailto:tobiasarraiza17@gmail.com">
              &#x2192; tobiasarraiza17@gmail.com
            </a>
          </div>
          <div className="footer-link">
            <a href="tel:+5491138032652">
              &#x2192; +54 9 11 38032652
            </a>
          </div>
        </div>
        <div className="footer-sub-col">
          <div className="footer-link">
            <a href="https://www.instagram.com/tobiasarraiza_/" target="_blank" rel="noopener noreferrer">
              &#x2192; Instagram
            </a>
          </div>
          <div className="footer-link">
            <a href="https://www.behance.net/tobiasarraiza17" target="_blank" rel="noopener noreferrer">
              &#x2192; Behance
            </a>
          </div>
          <div className="footer-link">
            <a href="https://www.linkedin.com/in/tobias-arraiza/" target="_blank" rel="noopener noreferrer">
              &#x2192; LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="footer-col">
        <div className="footer-link">
          <p>&copy; Tobias Arraiza</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
