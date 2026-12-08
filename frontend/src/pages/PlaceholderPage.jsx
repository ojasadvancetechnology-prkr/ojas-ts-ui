import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { TalkToOjasButton } from "@/components/ContactDialog";

// Fallback for any taxonomy item that has no dedicated detail dataset yet.
// Shows a useful overview with clear next steps instead of an "unfinished" message.
export default function PlaceholderPage({ section, title }) {
  return <section className="placeholder-page" data-testid="placeholder-page"><div className="eyebrow" data-testid="placeholder-section">{section}</div><h1 data-testid="placeholder-title">{title}</h1><p data-testid="placeholder-description">Speak with the OJAS team about {title} — scope, approach and how it fits your operations.</p><TalkToOjasButton className="text-link" testId="placeholder-contact-link">Talk to OJAS <ArrowUpRight size={17} /></TalkToOjasButton><p><Link to="/industries" className="text-link">Browse industries</Link></p></section>;
}
