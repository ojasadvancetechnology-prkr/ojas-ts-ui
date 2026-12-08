import { Link } from "react-router-dom";
import { LinkedinIcon, InstagramIcon, TwitterIcon, YoutubeIcon, GithubIcon, FacebookIcon } from "@/components/SocialIcons";
import { CONTACT, PLACEHOLDERS, enquiryEmail } from "@/constants/contact";

const SOCIAL_LABELS = [
  ["linkedin", "LinkedIn", LinkedinIcon],
  ["x", "X", TwitterIcon],
  ["instagram", "Instagram", InstagramIcon],
  ["youtube", "YouTube", YoutubeIcon],
  ["github", "GitHub", GithubIcon],
  ["facebook", "Facebook", FacebookIcon],
];

export default function Footer() {
  const email = enquiryEmail();
  return <footer className="site-footer" data-testid="site-footer">
    <div className="footer-inner"><div>
      <Link to="/" className="footer-brand" data-testid="footer-logo-link">OJAS</Link>
      <p data-testid="footer-description">Continuous innovation for systems that sense, think, act and evolve.</p>
      <address className="footer-contact" data-testid="footer-contact">
        {CONTACT.addresses.map((address) => (
          <span className="footer-contact-item" key={address.id}>
            <span className="footer-contact-label">{address.label}</span>
            <span className="footer-contact-value">
              <img className="footer-flag" src={address.flagImage} alt={address.flagAlt} />
              {address.value}
            </span>
          </span>
        ))}
        <span className="footer-contact-item footer-contact-item-inline">
          <span className="footer-contact-label">Email</span>
          {email
            ? <a href={`mailto:${email}`}>{email}</a>
            : <span className="contact-placeholder">{PLACEHOLDERS.email}</span>}
        </span>
        <span className="footer-social">
          {SOCIAL_LABELS.filter(([key]) => CONTACT.social[key] || key === "linkedin" || key === "instagram").map(([key, label, Icon]) => (
            CONTACT.social[key]
              ? <a key={key} href={CONTACT.social[key]} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon size={18} aria-hidden="true" /></a>
              : <span key={key} className="social-icon-pending" aria-label={label} aria-disabled="true" title={`${label} — link pending`}><Icon size={18} aria-hidden="true" /></span>
          ))}
        </span>
      </address>
      </div><div className="footer-links">
      <Link to="/about" data-testid="footer-about-link">About</Link>
      <Link to="/contact" data-testid="footer-contact-link">Contact</Link>
      </div><span className="footer-meta" data-testid="footer-copyright">© {new Date().getFullYear()} OJAS</span>
    </div>
  </footer>;
}
