import { createContext, useContext, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";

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
  const change = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL || ""}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (!response.ok) throw new Error("Unable to send enquiry");
      setSubmitted(true);
      setForm(emptyForm);
      window.setTimeout(() => setSubmitted(false), 5000);
    } catch {
      setError("We couldn't send your enquiry right now. Please email contact@ojas-ts.com.");
    }
  };
  return <form className="contact-form contact-dialog-form" onSubmit={submit} noValidate>
    <div className="contact-form-header"><div className="eyebrow">Enquiry form</div><h3>Tell us about your challenge.</h3></div>
    <div className="contact-form-grid">
      <label className="contact-field"><span>Name</span><input type="text" required value={form.name} onChange={change("name")} placeholder="Your full name" /></label>
      <label className="contact-field"><span>Company</span><input type="text" value={form.company} onChange={change("company")} placeholder="Company or organisation" /></label>
      <label className="contact-field"><span>Email</span><input type="email" required value={form.email} onChange={change("email")} placeholder="you@company.com" /></label>
      <label className="contact-field"><span>Phone</span><input type="tel" value={form.phone} onChange={change("phone")} placeholder="+91 · optional" /></label>
      <label className="contact-field contact-field-full"><span>Subject / Interest</span><select value={form.subject} onChange={change("subject")} required><option value="" disabled>Select an area</option>{interestOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
      <label className="contact-field contact-field-full"><span>Message</span><textarea rows={5} required value={form.message} onChange={change("message")} placeholder="Briefly describe the challenge you’re working on." /></label>
    </div>
    <div className="contact-form-footer"><button type="submit" className="button-primary">Send Enquiry <ArrowRight size={16} /></button>{submitted && <div className="contact-success"><CheckCircle2 size={16} /><span>Thanks — your enquiry is queued. We’ll be in touch shortly.</span></div>}<p className="contact-form-note">By sending this enquiry you agree to be contacted by the OJAS team. We never share your details.</p></div>
    {error && <div className="contact-error" role="alert">{error}</div>}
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
