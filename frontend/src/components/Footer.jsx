import { Link } from "react-router-dom";

export default function Footer() {
  return <footer className="site-footer" data-testid="site-footer">
    <div className="footer-inner"><div>
      <Link to="/" className="footer-brand" data-testid="footer-logo-link">OJAS</Link>
      <p data-testid="footer-description">Continuous innovation for systems that sense, think, act and evolve.</p>
      </div><div className="footer-links">
      {/* <Link to="/platorms" data-testid="footer-platforms-link">Platforms</Link>
      <Link to="/solutions" data-testid="footer-solutions-link">Solutions</Link>
      <Link to="/rd-innovation" data-testid="footer-rd-link">R&D / Innovation</Link> */}
      <Link to="/industries" data-testid="footer-industries-link">Industries</Link>
      <Link to="/technologies" data-testid="footer-technologies-link">Technologies</Link>
      <Link to="/about" data-testid="footer-about-link">About</Link>
      <Link to="/contact" data-testid="footer-contact-link">Contact</Link>
      </div><span className="footer-meta" data-testid="footer-copyright">© {new Date().getFullYear()} OJAS</span>
    </div>
  </footer>;
}