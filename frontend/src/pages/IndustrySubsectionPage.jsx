import { Fragment } from "react";
import { ArrowUpRight, ArrowDown, Plus } from "lucide-react";
import {
  Bot,
  ScanSearch,
  ScanLine,
  Wrench,
  BarChart3,
  LineChart,
  Gauge,
  Cpu,
  Eye,
  Cog,
  ShieldCheck,
  TrendingUp,
  Activity,
  FlaskConical,
  Fingerprint,
  BrainCircuit,
  Network,
  Radar,
  Radio,
} from "lucide-react";
import { TalkToOjasButton } from "@/components/ContactDialog";

// String -> icon map so page content can stay in a plain data file.
const ICONS = {
  Bot,
  ScanSearch,
  ScanLine,
  Wrench,
  BarChart3,
  LineChart,
  Gauge,
  Cpu,
  Eye,
  Cog,
  ShieldCheck,
  TrendingUp,
  Activity,
  FlaskConical,
  Fingerprint,
  BrainCircuit,
  Network,
  Radar,
  Radio,
};

function Icon({ name, size = 20 }) {
  const Cmp = ICONS[name] || Bot;
  return <Cmp size={size} strokeWidth={1.6} />;
}

// Reusable, data-driven industry subsection detail page.
// Structure: Hero -> FocusAreas -> Capabilities -> Applications -> CTA
export default function IndustrySubsectionPage({ data }) {
  const { section, hero, focusAreas, capabilities, applications, cta } = data;

  return (
    <div className="subsection-page" data-testid="subsection-page">
      {/* 1. HERO */}
      <section className="subsection-hero" data-testid="subsection-hero">
        <div className="subsection-hero-media" aria-hidden="true">
          <img src={hero.image} alt="" loading="eager" />
          <div className="subsection-hero-grid" />
          <div className="subsection-hero-shade" />
        </div>
        <div className="subsection-hero-content">
          <div className="eyebrow" data-testid="subsection-hero-eyebrow">
            {hero.index} — {hero.eyebrow}
          </div>
          <h1 data-testid="subsection-hero-title">{hero.title}</h1>
          <p className="subsection-hero-headline">{hero.headline}</p>
          <p className="subsection-hero-desc">{hero.description}</p>
          <div className="subsection-hero-actions">
            <TalkToOjasButton className="button-primary" testId="subsection-hero-cta">
              Talk to OJAS <ArrowUpRight size={16} />
            </TalkToOjasButton>
          </div>
        </div>
        <div className="subsection-hero-meta">
          <span>{section}</span>
          <span>OJAS — Physical AI</span>
        </div>
      </section>

      {/* 2. FOCUS AREAS */}
      <section className="subsection-focus" data-testid="subsection-focus">
        <div className="section-heading">
          <div className="eyebrow">Focus Areas</div>
          <h2>What we focus on.</h2>
        </div>
        <div className="focus-area-grid">
          {focusAreas.map((fa) => (
            <div
              className="focus-area-card"
              key={fa.label}
              data-testid={`focus-area-${fa.label}`}
            >
              <span className="focus-area-icon">
                <Icon name={fa.icon} size={22} />
              </span>
              <h3>{fa.label}</h3>
              <span className="focus-area-glow" aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>

      {/* 3. OJAS CAPABILITIES */}
      <section className="subsection-cap" data-testid="subsection-capabilities">
        <div className="subsection-cap-inner">
          <div className="subsection-cap-copy">
            <div className="section-heading">
              <div className="eyebrow">{capabilities.eyebrow}</div>
              <h2>{capabilities.heading}</h2>
              <p>{capabilities.description}</p>
            </div>
            <div className="cap-flow" data-testid="cap-flow">
              <div className="cap-flow-label">Capabilities</div>
              <div className="cap-row cap-row-inputs">
                {capabilities.inputs.map((node, i) => (
                  <Fragment key={node.label}>
                    {i > 0 && (
                      <span className="cap-plus" aria-hidden="true">
                        <Plus size={13} />
                      </span>
                    )}
                    <span className="cap-node">
                      <span className="cap-node-icon">
                        <Icon name={node.icon} size={15} />
                      </span>
                      {node.label}
                    </span>
                  </Fragment>
                ))}
              </div>
              <div className="cap-arrow" aria-hidden="true">
                <span className="cap-arrow-line" />
                <span className="cap-arrow-icon">
                  <ArrowDown size={16} />
                </span>
              </div>
              <div className="cap-flow-label">Outcomes</div>
              <div className="cap-row cap-row-outputs">
                {capabilities.outputs.map((node) => (
                  <span className="cap-node cap-node-out" key={node.label}>
                    <span className="cap-node-icon cap-node-icon-out">
                      <Icon name={node.icon} size={15} />
                    </span>
                    {node.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="subsection-cap-media">
            <img src={capabilities.image} alt="" loading="lazy" />
            <div className="subsection-cap-media-shade" />
          </div>
        </div>
      </section>

      {/* 4. APPLICATION AREAS */}
      <section className="subsection-apps" data-testid="subsection-applications">
        <div className="section-heading">
          <div className="eyebrow">{applications.eyebrow}</div>
          <h2>{applications.heading}</h2>
          <p>{applications.description}</p>
        </div>
        <div className="application-grid">
          {applications.items.map((app) => (
            <div className="application-card" key={app.title} data-testid={`application-${app.title}`}>
              <span className="application-icon">
                <Icon name={app.icon} size={20} />
              </span>
              <span className="application-tag">{app.tag}</span>
              <h3>{app.title}</h3>
              <p>{app.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CTA */}
      <section className="subsection-cta" data-testid="subsection-cta">
        <div className="subsection-cta-inner">
          <div>
            <div className="eyebrow">{cta.eyebrow}</div>
            <h2>{cta.title}</h2>
            <p>{cta.description}</p>
          </div>
          <TalkToOjasButton className="button-primary" testId="subsection-cta-contact">
            Talk to OJAS <ArrowUpRight size={16} />
          </TalkToOjasButton>
        </div>
      </section>
    </div>
  );
}
