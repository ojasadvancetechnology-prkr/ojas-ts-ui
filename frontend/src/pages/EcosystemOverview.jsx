import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import Img from "@/components/Img";
import CompanyLogo from "@/components/CompanyLogo";
import { TalkToOjasButton } from "@/components/ContactDialog";
import usePageTitle from "@/lib/usePageTitle";
import { ECOSYSTEM, ECOSYSTEM_CATEGORIES, ECOSYSTEM_DISCLAIMER } from "@/data/ecosystem";
import { IMAGES as I } from "@/data/imageLibrary";

export default function EcosystemOverview() {
  usePageTitle(
    "Technology Partners & Industrial Ecosystem",
    "The industrial automation, software, robotics, AI, IIoT and cybersecurity technology ecosystem OJAS works with: Siemens, Rockwell Automation, AVEVA, Litmus, Velotic, PTC, Dassault Systèmes, Tulip, NVIDIA, FANUC, Unitree, Claroty and Fortinet.",
  );
  const [category, setCategory] = useState("All");
  const list = category === "All" ? ECOSYSTEM : ECOSYSTEM.filter((c) => c.category === category);

  return (
    <div className="ecosystem-page" data-testid="ecosystem-page">
      <section className="home-hero taxonomy-group-hero" data-testid="ecosystem-hero">
        <div className="hero-media" aria-hidden="true">
          <Img src={I.techHero} alt="" />
          <Img src={I.kepwareCard} alt="" />
          <Img src={I.iotHero} alt="" />
          <Img src={I.twinCard} alt="" />
          <div className="hero-media-shade" />
        </div>
        <div className="hero-content">
          <div className="eyebrow">Technology Partners &amp; Industrial Ecosystem</div>
          <h1>The platforms behind <span>smart manufacturing.</span></h1>
          <p>
            Industrial automation, software, robotics, AI, IIoT and cybersecurity leaders that make up the ecosystem OJAS engineers, integrates and deploys across.
          </p>
        </div>
        <div className="hero-index"><span>OJAS / ECOSYSTEM</span></div>
      </section>

      <section className="ecosystem-section" data-testid="ecosystem-grid-section">
        <div className="ecosystem-filters" role="group" aria-label="Filter by technology area">
          {ECOSYSTEM_CATEGORIES.map((c) => (
            <button
              type="button"
              key={c}
              className={`ecosystem-filter${c === category ? " active" : ""}`}
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
            >{c}</button>
          ))}
        </div>

        <div className="ecosystem-grid">
          {list.map((co) => (
            <Link to={`/ecosystem/${co.slug}`} className="ecosystem-card" key={co.slug} data-testid={`ecosystem-card-${co.slug}`}>
              <span className="ecosystem-card-logo"><CompanyLogo slug={co.slug} name={co.name} /></span>
              <span className="application-tag">{co.category}</span>
              <h3>{co.name}</h3>
              <p>{co.tagline}</p>
              <span className="ecosystem-card-domains">
                {co.domains.map((d) => <span key={d}>{d}</span>)}
              </span>
              <span className="card-link">View details <ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>

        <p className="ecosystem-disclaimer" data-testid="ecosystem-disclaimer">{ECOSYSTEM_DISCLAIMER}</p>
      </section>

      <section className="taxonomy-group-cta">
        <div className="taxonomy-group-cta-inner">
          <div>
            <div className="eyebrow">Choosing a platform?</div>
            <h2>Bring the problem. <span>We’ll help select and integrate.</span></h2>
            <p>OJAS helps teams evaluate, integrate and operationalise industrial technology platforms.</p>
          </div>
          <TalkToOjasButton className="button-primary" testId="ecosystem-cta-contact">Talk to OJAS <ExternalLink size={16} /></TalkToOjasButton>
        </div>
      </section>
    </div>
  );
}
