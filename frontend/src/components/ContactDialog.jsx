import { createContext, useContext, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { contactFieldLimits, validateContactForm } from "@/lib/contactValidation";
import InterestSelect from "@/components/InterestSelect";

const ContactDialogContext = createContext(null);
const interestOptions = ["Physical AI & Robotics", "Smart Factory / Industry 4.0", "AI Quality Inspection", "Predictive Operations", "Autonomous Material Movement", "R&D Collaboration", "Partnership / Investment", "Something else"];
const emptyForm = { name: "", company: "", email: "", phone: "", subject: "", message: "" };

export function useContactDialog() {
  const context = useContext(ContactDialogContext);
  if (!context) throw new Error("useContactDialog must be used within ContactDialogProvider");
  return context;
}

function EnquiryForm() {
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const change = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setFieldErrors((current) => ({ ...current, [field]: "" }));
  };
  const changeValue = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: "" }));
  };
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    const { errors, payload } = validateContactForm(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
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
      setForm(emptyForm);
      window.setTimeout(() => setSubmitted(false), 5000);
    } catch {
      setError("We couldn't send your enquiry right now. Please email contact@ojas-ts.com.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const validationMessage = Object.values(fieldErrors).find(Boolean);
  return <form className="contact-form contact-dialog-form" onSubmit={submit} noValidate>
    <div className="contact-form-header"><div className="eyebrow">Enquiry form</div><h3>Tell us about your challenge.</h3><p className="contact-required-note"><span aria-hidden="true">*</span> Required fields</p></div>

    {/* Top banner for validation / server errors and success */}
    {(error || validationMessage) && (
      <div className={`contact-alert ${error ? "contact-error" : "contact-success"}`} role="alert">
        {error || validationMessage}
      </div>
    )}
    {submitted && (
      <div className="contact-alert contact-success">
        <CheckCircle2 size={16} />
        <span>Thanks — your enquiry is queued. We&rsquo;ll be in touch shortly.</span>
      </div>
    )}
    <div className="contact-form-grid">
      <label className={`contact-field${fieldErrors.name ? " contact-field-invalid" : ""}`}><span>Name <b aria-hidden="true">*</b></span><input type="text" required value={form.name} onChange={change("name")} placeholder="Your full name" maxLength={contactFieldLimits.name} aria-invalid={Boolean(fieldErrors.name)} /></label>
      <label className={`contact-field${fieldErrors.company ? " contact-field-invalid" : ""}`}><span>Company</span><input type="text" value={form.company} onChange={change("company")} placeholder="Company or organisation" maxLength={contactFieldLimits.company} aria-invalid={Boolean(fieldErrors.company)} /></label>
      <label className={`contact-field${fieldErrors.email ? " contact-field-invalid" : ""}`}><span>Email <b aria-hidden="true">*</b></span><input type="email" required value={form.email} onChange={change("email")} placeholder="you@company.com" maxLength={contactFieldLimits.email} aria-invalid={Boolean(fieldErrors.email)} /></label>
      <label className={`contact-field${fieldErrors.phone ? " contact-field-invalid" : ""}`}><span>Phone</span><input type="tel" value={form.phone} onChange={change("phone")} placeholder="+91 98765 43210" maxLength={contactFieldLimits.phone} aria-invalid={Boolean(fieldErrors.phone)} /></label>
      <label className={`contact-field contact-field-full${fieldErrors.subject ? " contact-field-invalid" : ""}`}><span>Subject / Interest <b aria-hidden="true">*</b></span><InterestSelect id="dialog-input-subject" value={form.subject} onValueChange={(value) => changeValue("subject", value)} options={interestOptions} invalid={Boolean(fieldErrors.subject)} /></label>
      <label className={`contact-field contact-field-full${fieldErrors.message ? " contact-field-invalid" : ""}`}><span>Message</span><textarea rows={5} value={form.message} onChange={change("message")} placeholder="Briefly describe the challenge you’re working on." maxLength={contactFieldLimits.message} aria-invalid={Boolean(fieldErrors.message)} /></label>
    </div>
    <div className="contact-form-footer"><button type="submit" className="button-primary" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send Enquiry"} <ArrowRight size={16} /></button><p className="contact-form-note">By sending this enquiry you agree to be contacted by the OJAS team. We never share your details.</p></div>
  </form>;
}

export function ContactDialogProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = previousOverflow; };
  }, [isOpen]);
  return <ContactDialogContext.Provider value={{ openContactDialog: () => setIsOpen(true) }}>
    {children}
    {isOpen && <div className="contact-dialog-backdrop" role="presentation" onMouseDown={() => setIsOpen(false)}><section className="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-dialog-title" onMouseDown={(event) => event.stopPropagation()}><button className="contact-dialog-close" type="button" onClick={() => setIsOpen(false)} aria-label="Close contact form"><X size={20} /></button><h2 id="contact-dialog-title" className="sr-only">Contact OJAS</h2><EnquiryForm /></section></div>}
  </ContactDialogContext.Provider>;
}

export function TalkToOjasButton({ className = "", testId, children }) {
  const { openContactDialog } = useContactDialog();
  return <button type="button" className={`contact-trigger ${className}`} onClick={openContactDialog} data-testid={testId}>{children}</button>;
}
