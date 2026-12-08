import { createContext, useContext, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { contactFieldLimits, validateContactForm } from "@/lib/contactValidation";
import InterestSelect from "@/components/InterestSelect";
import PhoneInput from "@/components/PhoneInput";
import { ENQUIRY_INTEREST_OPTIONS } from "@/constants/navigation";
import { enquiryEmail } from "@/constants/contact";

const ContactDialogContext = createContext(null);
const emptyForm = { name: "", company: "", email: "", phone: "", subject: "", message: "" };

export function useContactDialog() {
  const context = useContext(ContactDialogContext);
  if (!context) throw new Error("useContactDialog must be used within ContactDialogProvider");
  return context;
}

// The single canonical enquiry form — used both inside the Talk to OJAS
// dialog and on the standalone Contact page, so every entry point on the
// site collects the same fields with the same validation and options.
export function EnquiryForm({ className = "", testIdPrefix = "contact" }) {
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
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || ""}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error("Unable to send enquiry");
      setSubmitted(true);
      setForm(emptyForm);
      window.setTimeout(() => setSubmitted(false), 8000);
    } catch {
      setError(enquiryEmail() ? `We couldn't send your enquiry right now. Please email ${enquiryEmail()}.` : "We couldn't send your enquiry right now. Please try again in a few minutes.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return <form className={`contact-form ${className}`} onSubmit={submit} data-testid={`${testIdPrefix}-form`} noValidate>
    <div className="contact-form-header"><div className="eyebrow">Enquiry form</div><h3>Tell us about your challenge.</h3><p className="contact-required-note"><span aria-hidden="true">*</span> Required fields</p></div>

    {/* Top banner for validation / server errors and success */}
    {error && (
      <div className="contact-alert contact-error" role="alert">
        {error}
      </div>
    )}
    {submitted && (
      <div className="contact-alert contact-success" data-testid={`${testIdPrefix}-success`} role="status">
        <CheckCircle2 size={16} />
        <span>Thank you — your enquiry has been sent. Our team will be in touch shortly.</span>
      </div>
    )}
    <div className="contact-form-grid">
      <label className={`contact-field${fieldErrors.name ? " contact-field-invalid" : ""}`}>
        <span>Name <b aria-hidden="true">*</b></span>
        <input type="text" required value={form.name} onChange={change("name")} placeholder="Your full name" data-testid={`${testIdPrefix}-input-name`} maxLength={contactFieldLimits.name} aria-invalid={Boolean(fieldErrors.name)} />
        {fieldErrors.name && <span className="contact-field-error">{fieldErrors.name}</span>}
      </label>
      <label className={`contact-field${fieldErrors.company ? " contact-field-invalid" : ""}`}>
        <span>Company</span>
        <input type="text" value={form.company} onChange={change("company")} placeholder="Company or organisation" data-testid={`${testIdPrefix}-input-company`} maxLength={contactFieldLimits.company} aria-invalid={Boolean(fieldErrors.company)} />
        {fieldErrors.company && <span className="contact-field-error">{fieldErrors.company}</span>}
      </label>
      <label className={`contact-field${fieldErrors.email ? " contact-field-invalid" : ""}`}>
        <span>Email <b aria-hidden="true">*</b></span>
        <input type="email" required value={form.email} onChange={change("email")} placeholder="you@company.com" data-testid={`${testIdPrefix}-input-email`} maxLength={contactFieldLimits.email} aria-invalid={Boolean(fieldErrors.email)} />
        {fieldErrors.email && <span className="contact-field-error">{fieldErrors.email}</span>}
      </label>
      <label className={`contact-field${fieldErrors.phone ? " contact-field-invalid" : ""}`}>
        <span>Phone</span>
        <PhoneInput value={form.phone} onChange={(value) => changeValue("phone", value)} error={fieldErrors.phone} />
      </label>
      <label className={`contact-field contact-field-full${fieldErrors.subject ? " contact-field-invalid" : ""}`}>
        <span>Subject / Interest <b aria-hidden="true">*</b></span>
        <InterestSelect id={`${testIdPrefix}-input-subject`} value={form.subject} onValueChange={(value) => changeValue("subject", value)} options={ENQUIRY_INTEREST_OPTIONS} testId={`${testIdPrefix}-input-subject`} invalid={Boolean(fieldErrors.subject)} />
        {fieldErrors.subject && <span className="contact-field-error">{fieldErrors.subject}</span>}
      </label>
      <label className={`contact-field contact-field-full${fieldErrors.message ? " contact-field-invalid" : ""}`}>
        <span>Message</span>
        <textarea rows={5} value={form.message} onChange={change("message")} placeholder="Briefly describe the challenge you’re working on." data-testid={`${testIdPrefix}-input-message`} maxLength={contactFieldLimits.message} aria-invalid={Boolean(fieldErrors.message)} />
        {fieldErrors.message && <span className="contact-field-error">{fieldErrors.message}</span>}
      </label>
    </div>
    <div className="contact-form-footer">
      <button type="submit" className="button-primary" data-testid={`${testIdPrefix}-submit`} disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send Enquiry"} <ArrowRight size={16} /></button>
      <p className="contact-form-note">By sending this enquiry you agree to be contacted by the OJAS team. We never share your details.</p>
    </div>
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
    {isOpen && <div className="contact-dialog-backdrop" role="presentation" onMouseDown={() => setIsOpen(false)}><section className="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-dialog-title" onMouseDown={(event) => event.stopPropagation()}><button className="contact-dialog-close" type="button" onClick={() => setIsOpen(false)} aria-label="Close contact form"><X size={20} /></button><h2 id="contact-dialog-title" className="sr-only">Contact OJAS</h2><EnquiryForm className="contact-dialog-form" testIdPrefix="dialog" /></section></div>}
  </ContactDialogContext.Provider>;
}

export function TalkToOjasButton({ className = "", testId, children }) {
  const { openContactDialog } = useContactDialog();
  return <button type="button" className={`contact-trigger ${className}`} onClick={openContactDialog} data-testid={testId}>{children}</button>;
}
