import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { TalkToOjasButton } from "@/components/ContactDialog";

export default function PlaceholderPage({ section, title }) {
  return <section className="placeholder-page" data-testid="placeholder-page"><div className="eyebrow" data-testid="placeholder-section">{section}</div><h1 data-testid="placeholder-title">{title}</h1><p data-testid="placeholder-description">This route is ready for the next chapter of the OJAS experience.</p><TalkToOjasButton className="text-link" testId="placeholder-contact-link">Talk to OJAS <ArrowUpRight size={17} /></TalkToOjasButton></section>;
}
