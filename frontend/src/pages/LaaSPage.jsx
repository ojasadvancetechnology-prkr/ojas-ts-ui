import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Img from "@/components/Img";
import IconByName from "@/components/IconByName";
import ServiceCardGrid from "@/components/ServiceCardGrid";
import { TalkToOjasButton } from "@/components/ContactDialog";
import usePageTitle from "@/lib/usePageTitle";
import {
  LAAS_HERO, LAAS_INTRO, LAAS_STEPS, LAAS_SERVICES, LAAS_FOCUS_TOPICS,
  LAAS_BENEFITS, LAAS_GALLERY, LAAS_NOTE, SEMICONDUCTORS_PATH,
} from "@/data/laas";

const scrollToServices = () =>
  document.getElementById("laas-services")?.scrollIntoView({ behavior: "smooth", block: "start" });

export default function LaaSPage() {
  usePageTitle(
    "LaaS – Lab as a Service for Semiconductors",
    "Lab as a Service: remote, cloud-connected semiconductor laboratories for R&D, prototyping, testing, validation and AI-based analytics.",
  );

  return (
    <div className="subsection-page laas-page" data-testid="laas-page">
      {/* HERO */}
      <section className="subsection-hero" data-testid="laas-hero">
        <div className="subsection-hero-media" aria-hidden="true">
          <Img src={LAAS_HERO.image} alt="" loading="eager" />
          <div className="subsection-hero-grid" />
          <div className="subsection-hero-shade" />
        </div>
        <div className="subsection-hero-content">
          <Link to={SEMICONDUCTORS_PATH} className="back-link" data-testid="laas-back-link">
            <ArrowLeft size={15} /> Back to Electronics &amp; Semiconductors
          </Link>
          <div className="eyebrow">{LAAS_HERO.eyebrow}</div>
          <h1>{LAAS_HERO.title}</h1>
          <p className="subsection-hero-headline">{LAAS_HERO.headline}</p>
          <p className="subsection-hero-desc">{LAAS_HERO.description}</p>
          <div className="hero-actions-inline">
            <button type="button" className="button-primary" onClick={scrollToServices}>Explore LaaS services</button>
            <TalkToOjasButton className="button-outline" testId="laas-hero-contact">Talk to OJAS <ArrowUpRight size={16} /></TalkToOjasButton>
          </div>
        </div>
        <div className="subsection-hero-meta">
          <span>Industries · Semiconductors</span>
          <span>OJAS — Lab as a Service</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="laas-intro" data-testid="laas-intro">
        <div className="laas-intro-copy">
          <div className="eyebrow">Introduction</div>
          <h2>{LAAS_INTRO.heading}</h2>
          {LAAS_INTRO.body.map((p) => <p key={p}>{p}</p>)}
          <ul className="laas-chips" aria-label="LaaS focus areas">
            {LAAS_FOCUS_TOPICS.map((t) => (
              <li key={t}><button type="button" onClick={scrollToServices}>{t}</button></li>
            ))}
          </ul>
        </div>
        <div className="laas-intro-media">
          <Img src={LAAS_INTRO.image} alt="Semiconductor test bench in a laboratory" loading="lazy" />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="laas-steps-section" data-testid="laas-how-it-works">
        <div className="section-heading">
          <div className="eyebrow">How it works</div>
          <h2>From request to results in five steps.</h2>
        </div>
        <ol className="laas-steps">
          {LAAS_STEPS.map((s, i) => (
            <li className="laas-step" key={s.title}>
              <span className="laas-step-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="laas-step-icon"><IconByName name={s.icon} size={22} /></span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* SERVICES */}
      <section className="laas-services" id="laas-services" data-testid="laas-services">
        <div className="section-heading">
          <div className="eyebrow">LaaS services</div>
          <h2>Laboratory capability, service by service.</h2>
          <p>Select any service to see its technical features, applications and benefits.</p>
        </div>
        <ServiceCardGrid items={LAAS_SERVICES} testPrefix="laas" />
      </section>

      {/* GALLERY */}
      <section className="laas-gallery-section" data-testid="laas-gallery">
        <div className="section-heading">
          <div className="eyebrow">Inside the lab</div>
          <h2>Where semiconductor work gets done.</h2>
        </div>
        <div className="laas-gallery">
          {LAAS_GALLERY.map((g) => (
            <figure key={g.caption}>
              <Img src={g.image} alt={g.caption} loading="lazy" />
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="laas-benefits" data-testid="laas-benefits">
        <div className="section-heading">
          <div className="eyebrow">Benefits</div>
          <h2>Why teams choose Lab as a Service.</h2>
        </div>
        <div className="laas-benefit-grid">
          {LAAS_BENEFITS.map((b) => (
            <div className="laas-benefit" key={b.title}>
              <span className="application-icon"><IconByName name={b.icon} size={20} /></span>
              <h3>{b.title}</h3>
              <p>{b.description}</p>
            </div>
          ))}
        </div>
        <p className="laas-note">{LAAS_NOTE}</p>
      </section>

      {/* CTA */}
      <section className="subsection-cta" data-testid="laas-cta">
        <div className="subsection-cta-inner">
          <div>
            <div className="eyebrow">Let’s build</div>
            <h2>Put a semiconductor lab to work for your team.</h2>
            <p>Tell us what you need to design, test or validate and we will scope the right laboratory capability with you.</p>
          </div>
          <TalkToOjasButton className="button-primary" testId="laas-cta-contact">Talk to OJAS <ArrowUpRight size={16} /></TalkToOjasButton>
        </div>
      </section>
    </div>
  );
}
