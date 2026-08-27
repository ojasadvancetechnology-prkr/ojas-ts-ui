import Img from "@/components/Img";
import { Navigate } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { TalkToOjasButton } from "@/components/ContactDialog";
import { getTechnology } from "@/data/technologies";

// Fallback storytelling pipeline (used only if a technology omits its own).
const DEFAULT_PIPELINE = ["AI", "Sensors", "Perception", "Reasoning", "Decision", "Physical Action"];

// Reusable, data-driven Technologies detail page.
// Structure: Hero -> Technology Overview (+ pipeline) -> OJAS Example ->
// What OJAS Provides (progression) -> Final CTA.
// Distinct, more R&D / forward-looking layout than the Industries template.
export default function TechnologyDetail({ slug }) {
  const data = getTechnology(slug);
  if (!data) return <Navigate to="/technologies" replace />;

  const { index, eyebrow, title, headline, description, image, example, provides, cta } = data;
  const pipeline = Array.isArray(data.pipeline) && data.pipeline.length ? data.pipeline : DEFAULT_PIPELINE;
  const stages = provides && Array.isArray(provides.stages) ? provides.stages : [];

  return (
    <div className="tech-page" data-testid="tech-page">
      {/* 1. HERO */}
      <section className="tech-hero" data-testid="tech-hero">
        <div className="tech-hero-media" aria-hidden="true">
          <Img src={image} alt="" loading="eager" />
          <div className="tech-hero-grid" />
          <div className="tech-hero-scan" />
          <div className="tech-hero-shade" />
        </div>
        <div className="tech-hero-content">
          <div className="tech-eyebrow" data-testid="tech-hero-eyebrow">
            <span className="tech-bracket">[</span> {eyebrow} <span className="tech-bracket">]</span>
          </div>
          <h1 data-testid="tech-hero-title">{headline}</h1>
          <p className="tech-hero-desc">{description}</p>
          {/* <div className="tech-hero-actions">
            <TalkToOjasButton className="button-primary" testId="tech-hero-cta">
              Talk to OJAS <ArrowUpRight size={16} />
            </TalkToOjasButton>
          </div> */}
        </div>
        <div className="tech-hero-meta">
          <span>TECHNOLOGY // {title}</span>
          <span>OJAS R&amp;D</span>
        </div>
      </section>

      {/* 2. TECHNOLOGY OVERVIEW */}
      <section className="tech-overview" data-testid="tech-overview">
        <div className="tech-overview-head">
          <div className="tech-section-label">Technology Overview</div>
          <div className="tech-readout" aria-hidden="true">
            <span className="tech-readout-dot" />
            <span>{index} · R&amp;D Focus</span>
          </div>
        </div>
        <div className="tech-overview-copy">
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="tech-pipeline" data-testid="tech-pipeline">
          <div className="tech-pipeline-label-row">Capability Pipeline</div>
          <div className="tech-pipeline-row">
            {pipeline.map((node, i) => (
              <div className="tech-pipeline-item" key={node}>
                <div className="tech-pipeline-node">
                  <span className="tech-pipeline-index">{String(i + 1).padStart(2, "0")}</span>
                  <span className="tech-pipeline-label">{node}</span>
                </div>
                {i < pipeline.length - 1 && (
                  <span className="tech-pipeline-arrow" aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OJAS EXAMPLE */}
      <section className="tech-example" data-testid="tech-example">
        <div className="tech-example-card">
          <div className="tech-example-media">
            <Img src={example.image} alt="" loading="lazy" />
            <div className="tech-example-media-shade" />
            <span className="tech-example-badge">R&amp;D · Proof of Concept</span>
          </div>
          <div className="tech-example-body">
            <div className="tech-section-label">{example.eyebrow}</div>
            <h2>{example.title}</h2>
            <p>{example.description}</p>
            <p className="tech-example-detail">{example.detail}</p>
          </div>
        </div>
      </section>

      {/* 4. WHAT OJAS PROVIDES */}
      <section className="tech-provides" data-testid="tech-provides">
        <div className="tech-provides-head">
          <div className="tech-section-label">{provides.eyebrow}</div>
          <p>{provides.description}</p>
        </div>
        <div className="tech-steps" data-testid="tech-steps">
          <div className="tech-steps-rail" aria-hidden="true" />
          {stages.map((stage, i) => (
            <div className="tech-step" key={stage} data-testid={`tech-step-${stage}`}>
              <span className="tech-step-node">{String(i + 1).padStart(2, "0")}</span>
              <span className="tech-step-label">{stage}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="tech-cta" data-testid="tech-cta">
        <div className="tech-cta-inner">
          <div>
            <div className="tech-section-label">Let&rsquo;s prototype</div>
            <h2>{cta.title}</h2>
            <p>{cta.description}</p>
          </div>
          <TalkToOjasButton className="button-primary" testId="tech-cta-contact">
            Talk to OJAS <ArrowUpRight size={16} />
          </TalkToOjasButton>
        </div>
      </section>
    </div>
  );
}
