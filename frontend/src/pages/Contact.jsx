import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { TalkToOjasButton } from "@/components/ContactDialog";
import InterestSelect from "@/components/InterestSelect";
import { contactFieldLimits, validateContactForm } from "@/lib/contactValidation";

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v7.45h-4.55v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.5V22H7.62V8z" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
  </svg>
);

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.32-1.28-1.67-1.28-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.03 1.76 2.7 1.25 3.35.95.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.16 1.19.92-.26 1.9-.39 2.88-.39.98 0 1.96.13 2.88.39 2.2-1.5 3.16-1.19 3.16-1.19.62 1.59.23 2.76.11 3.05.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.05.78 2.12v3.14c0 .31.21.67.8.55C20.22 21.39 23.5 17.07 23.5 12 23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" />
  </svg>
);

const contactChannels = [
  {
    icon: Mail,
    label: "Email",
    value: "contact@ojas-ts.com",
    href: null,
    testid: "contact-email",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 95532 13579",
    href: "tel:+919553213579",
    testid: "contact-phone",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 95532 13579",
    href: "https://wa.me/919553213579?text=Hello%20OJAS%20team%2C%20I%E2%80%99m%20interested%20in%20learning%20more%20about%20your%20Physical%20AI%20and%20autonomous%20systems%20solutions.",
    testid: "contact-whatsapp",
  },
  {
    icon: MapPin,
    label: "Studio",
    value: "Tirupati, Andhra Pradesh",
    href: "https://www.google.com/maps/search/?api=1&query=Tirupati%2C%20Andhra%20Pradesh",
    testid: "contact-location",
  },
];

const socialLinks = [
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com", testid: "contact-linkedin" },
  { icon: TwitterIcon, label: "Twitter / X", href: "https://twitter.com", testid: "contact-twitter" },
  { icon: GithubIcon, label: "GitHub", href: "https://github.com", testid: "contact-github" },
  { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com", testid: "contact-instagram" },
];

const interestOptions = [
  "Physical AI & Robotics",
  "Smart Factory / Industry 4.0",
  "AI Quality Inspection",
  "Predictive Operations",
  "Autonomous Material Movement",
  "R&D Collaboration",
  "Partnership / Investment",
  "Something else",
];

const initialForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setFieldErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleValueChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const { errors, payload } = validateContactForm(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      // Show the first validation message in the top banner so users know why submit failed
      const first = Object.values(errors).find(Boolean);
      if (first) setError(first);
      return;
    }
    setIsSubmitting(true);
    try {
<<<<<<< HEAD
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
=======
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL || ""}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
>>>>>>> origin/main
      if (!response.ok) throw new Error("Unable to send enquiry");
      setSubmitted(true);
      setForm(initialForm);
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      setError("We couldn't send your enquiry right now. Please email contact@ojas-ts.com.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page" data-testid="contact-page">
      {/* INTRO */}
      <section className="contact-intro" data-testid="contact-intro">
        <div className="eyebrow">Contact OJAS</div>
        <h1>
          Let&rsquo;s build <span>what comes next.</span>
        </h1>
        <p>
          Companies, partners and innovators solving hard, real-world technology
          challenges — we want to hear from you. Tell us what you&rsquo;re trying
          to move, sense or make autonomous, and we&rsquo;ll bring the right
          people to the conversation.
        </p>
      </section>

      {/* CONTACT LAYOUT */}
      <section className="contact-layout" data-testid="contact-layout">
        {/* Left — info */}
        <aside className="contact-info" data-testid="contact-info">
          <div className="eyebrow">Reach us</div>
          <h2>
            One conversation is often <span>enough to start.</span>
          </h2>
          <p>
            Send us a note, or reach the team directly through any of the
            channels below. We usually respond within one business day.
          </p>

          <ul className="contact-channels">
            {contactChannels.map(({ icon: Icon, label, value, href, testid }) => (
              <li key={label} data-testid={testid}>
                <span className="contact-channel-icon">
                  <Icon size={17} />
                </span>
                <div className="contact-channel-body">
                  <span className="contact-channel-label">{label}</span>
                  {href ? (
                    <a href={href}>{value}</a>
                  ) : (
                    <span className="contact-channel-value">{value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="contact-socials" data-testid="contact-socials">
            <span className="contact-socials-label">Follow OJAS</span>
            <div className="contact-socials-list">
              {socialLinks.map(({ icon: Icon, label, href, testid }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  data-testid={testid}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </aside>

        {/* Right — form */}
        <form
          className="contact-form"
          onSubmit={handleSubmit}
          data-testid="contact-form"
          noValidate
        >
          <div className="contact-form-header">
            <div className="eyebrow">Enquiry form</div>
            <h3>Tell us about your challenge.</h3>
            <p className="contact-required-note"><span aria-hidden="true">*</span> Required fields</p>
          </div>

          {error && <div className="contact-alert contact-error" role="alert">{error}</div>}
          {submitted && <div className="contact-alert contact-success" data-testid="contact-success" role="status"><CheckCircle2 size={16} /><span>Thanks — your enquiry is queued. We&rsquo;ll be in touch shortly.</span></div>}

          <div className="contact-form-grid">
            <label className={`contact-field${fieldErrors.name ? " contact-field-invalid" : ""}`}>
              <span>Name <b aria-hidden="true">*</b></span>
              <input
                type="text"
                required
                value={form.name}
                onChange={handleChange("name")}
                placeholder="Your full name"
                data-testid="contact-input-name"
                maxLength={contactFieldLimits.name}
                aria-invalid={Boolean(fieldErrors.name)}
              />
              {fieldErrors.name && <span className="contact-field-error">{fieldErrors.name}</span>}
            </label>
            <label className={`contact-field${fieldErrors.company ? " contact-field-invalid" : ""}`}>
              <span>Company</span>
              <input
                type="text"
                value={form.company}
                onChange={handleChange("company")}
                placeholder="Company or organisation"
                data-testid="contact-input-company"
                maxLength={contactFieldLimits.company}
                aria-invalid={Boolean(fieldErrors.company)}
              />
              {fieldErrors.company && <span className="contact-field-error">{fieldErrors.company}</span>}
            </label>
            <label className={`contact-field${fieldErrors.email ? " contact-field-invalid" : ""}`}>
              <span>Email <b aria-hidden="true">*</b></span>
              <input
                type="email"
                required
                value={form.email}
                onChange={handleChange("email")}
                placeholder="you@company.com"
                data-testid="contact-input-email"
                maxLength={contactFieldLimits.email}
                aria-invalid={Boolean(fieldErrors.email)}
              />
              {fieldErrors.email && <span className="contact-field-error">{fieldErrors.email}</span>}
            </label>
            <label className={`contact-field${fieldErrors.phone ? " contact-field-invalid" : ""}`}>
              <span>Phone</span>
              <input
                type="tel"
                value={form.phone}
                onChange={handleChange("phone")}
                placeholder="+91 98765 43210"
                data-testid="contact-input-phone"
                maxLength={contactFieldLimits.phone}
                aria-invalid={Boolean(fieldErrors.phone)}
              />
              {fieldErrors.phone && <span className="contact-field-error">{fieldErrors.phone}</span>}
            </label>
            <label className={`contact-field contact-field-full${fieldErrors.subject ? " contact-field-invalid" : ""}`}>
              <span>Subject / Interest <b aria-hidden="true">*</b></span>
              <InterestSelect
                id="contact-input-subject"
                value={form.subject}
                onValueChange={(value) => handleValueChange("subject", value)}
                options={interestOptions}
                testId="contact-input-subject"
                invalid={Boolean(fieldErrors.subject)}
              />
              {fieldErrors.subject && <span className="contact-field-error">{fieldErrors.subject}</span>}
            </label>
            <label className={`contact-field contact-field-full${fieldErrors.message ? " contact-field-invalid" : ""}`}>
              <span>Message</span>
              <textarea
                rows={5}
                value={form.message}
                onChange={handleChange("message")}
                placeholder="Briefly describe the challenge you&rsquo;re working on."
                data-testid="contact-input-message"
                maxLength={contactFieldLimits.message}
                aria-invalid={Boolean(fieldErrors.message)}
              />
              {fieldErrors.message && <span className="contact-field-error">{fieldErrors.message}</span>}
            </label>
          </div>

          <div className="contact-form-footer">
            <button
              type="submit"
              className="button-primary"
              data-testid="contact-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending…" : "Send Enquiry"} <ArrowRight size={16} />
            </button>
            {false && submitted && (
              <div className="contact-success" data-testid="contact-success">
                <CheckCircle2 size={16} />
                <span>Thanks — your enquiry is queued. We&rsquo;ll be in touch shortly.</span>
              </div>
            )}
<<<<<<< HEAD
            {false && error && <div className="contact-error" role="alert">{error}</div>}
=======
            {error && <div className="contact-error" role="alert">{error}</div>}
>>>>>>> origin/main
            <p className="contact-form-note">
              By sending this enquiry you agree to be contacted by the OJAS team.
              We never share your details.
            </p>
          </div>
        </form>
      </section>

      {/* FINAL CTA */}
      {/* <section className="contact-final-cta" data-testid="contact-final-cta">
        <div className="contact-final-inner">
          <div>
            <div className="eyebrow">Still thinking?</div>
            <h2>
              Have a challenge <span>worth solving?</span>
            </h2>
            <p>
              Skip the form — reach a human on the OJAS team and start with a
              simple conversation.
            </p>
          </div>
          <TalkToOjasButton
            className="button-primary"
            testId="contact-final-cta-button"
          >
            Talk to OJAS <ArrowRight size={17} />
          </TalkToOjasButton>
        </div>
      </section> */}
    </div>
  );
}
