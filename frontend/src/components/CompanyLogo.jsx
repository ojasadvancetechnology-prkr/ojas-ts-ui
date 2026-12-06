import { useState } from "react";

// Shows the official logo supplied in /public/logos/<slug>.svg (then .png).
// If no file has been added yet, falls back to the company name as plain text
// so nothing is ever broken or fabricated. Never redraw a company's logo.
export default function CompanyLogo({ slug, name, className = "" }) {
  const [step, setStep] = useState(0);
  const sources = [`/logos/${slug}.svg`, `/logos/${slug}.png`];
  if (step >= sources.length) {
    return <span className={`company-wordmark ${className}`}>{name}</span>;
  }
  return (
    <img
      key={sources[step]}
      src={sources[step]}
      alt={`${name} logo`}
      className={`company-logo-img ${className}`}
      loading="lazy"
      onError={() => setStep((s) => s + 1)}
    />
  );
}
