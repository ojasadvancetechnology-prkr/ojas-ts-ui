import Img from "@/components/Img";
import { Fragment, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, ArrowDown, ArrowLeft, ArrowRight, Plus } from "lucide-react";
import ServiceCardGrid from "@/components/ServiceCardGrid";
import DetailModal from "@/components/DetailModal";
import usePageTitle from "@/lib/usePageTitle";
import { pickFocusImages } from "@/data/focusImages";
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
  const { section, hero, focusAreas, capabilities, applications, cta, pillars, specs, related, feature } = data;
  const { groupSlug } = useParams();
  const [activeApp, setActiveApp] = useState(null);
  usePageTitle(hero.title, hero.description);

  // Focus areas scroll to the most relevant content block on the page.
  const goToDetails = () => {
    const target = document.getElementById(pillars ? "subsection-pillars" : "subsection-applications");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Focus areas laid out as satellites around a central hub.
  const FOCUS_R = 35; // orbit radius, % of the square container
  // Hover preview image per focus area: an explicit `fa.image`, else the matching
  // pillar card (same title), else a topic-matched image — each one different.
  const topicImages = pickFocusImages(focusAreas.map((fa) => fa.label));
  const focusNodes = focusAreas.map((fa, i) => {
    const a = ((-90 + (360 / focusAreas.length) * i) * Math.PI) / 180;
    const pillar = pillars?.items?.find((p) => p.title === fa.label);
    const image = fa.image || pillar?.image || topicImages[i];
    const y = 50 + FOCUS_R * Math.sin(a);
    return { fa, image, x: 50 + FOCUS_R * Math.cos(a), y, below: y < 50 };
  });

  return (
    <div className="subsection-page" data-testid="subsection-page">
      {/* 1. HERO */}
      <section className="subsection-hero" data-testid="subsection-hero">
        <div className="subsection-hero-media" aria-hidden="true">
          <Img src={hero.image} alt="" loading="eager" />
          <div className="subsection-hero-grid" />
          <div className="subsection-hero-shade" />
        </div>
        <div className="subsection-hero-content">
          {groupSlug && (
            <Link to={`/industries/${groupSlug}`} className="back-link" data-testid="subsection-back-link">
              <ArrowLeft size={15} /> Back to {section.replace(/^Industries · /, "")}
            </Link>
          )}
          <div className="eyebrow" data-testid="subsection-hero-eyebrow">
            {hero.index} — {hero.eyebrow}
          </div>
          <h1 data-testid="subsection-hero-title">{hero.title}</h1>
          <p className="subsection-hero-headline">{hero.headline}</p>
          <p className="subsection-hero-desc">{hero.description}</p>
          {/* <div className="subsection-hero-actions">
            <TalkToOjasButton className="button-primary" testId="subsection-hero-cta">
              Talk to OJAS <ArrowUpRight size={16} />
            </TalkToOjasButton>
          </div> */}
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
        <div className="focus-orbit" data-testid="focus-orbit">
          <div className="focus-orbit-ring" aria-hidden="true" />
          <svg
            className="focus-orbit-lines"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {focusNodes.map(({ x, y }, i) => (
              <line key={i} x1="50" y1="50" x2={x} y2={y} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <div className="focus-orbit-core" aria-hidden="true">
            <span>OJAS</span>
            <small>FOCUS</small>
          </div>
          {focusNodes.map(({ fa, image, x, y, below }) => (
            <button
              type="button"
              className={`focus-orbit-node ${below ? "preview-below" : "preview-above"}`}
              key={fa.label}
              style={{ "--fx": x, "--fy": y }}
              onClick={goToDetails}
              aria-label={`${fa.label} – view details`}
              data-testid={`focus-area-${fa.label}`}
            >
              <span className="focus-orbit-dot">
                <Icon name={fa.icon} size={22} />
              </span>
              <span className="focus-orbit-label">{fa.label}</span>
              {image && (
                <span className="focus-orbit-preview" aria-hidden="true">
                  <Img src={image} alt="" loading="lazy" />
                </span>
              )}
            </button>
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
              <span className="cap-rule" aria-hidden="true" />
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
            <div className="cap-caption" aria-hidden="true">
              <span className="cap-caption-icon">
                <Cpu size={18} />
              </span>
              <span className="cap-caption-text">
                From connected machines to <span>intelligent</span> decisions.
              </span>
            </div>
          </div>
          <div className="subsection-cap-media">
            <Img src={capabilities.image} alt="" loading="lazy" />
            <div className="subsection-cap-media-shade" />
          </div>
        </div>
      </section>

      {/* 3b. PILLARS (clickable detail cards) */}
      {pillars && (
        <section className="subsection-pillars" id="subsection-pillars" data-testid="subsection-pillars">
          <div className="section-heading">
            <div className="eyebrow">{pillars.eyebrow}</div>
            <h2>{pillars.heading}</h2>
            <p>{pillars.description}</p>
          </div>
          <ServiceCardGrid items={pillars.items} testPrefix="pillar" />
        </section>
      )}

      {/* 3c. TECHNICAL SPECS TABLE */}
      {specs && (
        <section className="subsection-specs" data-testid="subsection-specs">
          <div className="section-heading">
            <div className="eyebrow">{specs.eyebrow}</div>
            <h2>{specs.heading}</h2>
            <p>{specs.description}</p>
          </div>
          <div className="specs-table-wrap">
            <table className="specs-table">
              <thead><tr>{specs.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>
                {specs.rows.map((row) => (
                  <tr key={row[0]}>{row.map((cell, i) => (i === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={cell}>{cell}</td>))}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 4. APPLICATION AREAS */}
      <section className="subsection-apps" id="subsection-applications" data-testid="subsection-applications">
        <div className="section-heading">
          <div className="eyebrow">{applications.eyebrow}</div>
          <h2>{applications.heading}</h2>
          <p>{applications.description}</p>
        </div>
        <div className="application-grid">
          {applications.items.map((app) => (
            <button
              type="button"
              className="application-card application-card-button"
              key={app.title}
              onClick={() => setActiveApp({ ...app, details: app.description, image: capabilities.image })}
              aria-haspopup="dialog"
              data-testid={`application-${app.title}`}
            >
              <span className="application-icon">
                <Icon name={app.icon} size={20} />
              </span>
              <span className="application-tag">{app.tag}</span>
              <h3>{app.title}</h3>
              <p>{app.description}</p>
              <span className="card-link">Learn more <ArrowRight size={15} /></span>
            </button>
          ))}
        </div>
      </section>
      {activeApp && <DetailModal item={activeApp} onClose={() => setActiveApp(null)} enquiryLabel="Discuss with OJAS" />}

      {/* 4b. FEATURE CALLOUT (e.g. LaaS under Semiconductors) */}
      {feature && (
        <section className="subsection-feature" data-testid="subsection-feature">
          <div className="subsection-feature-inner">
            <div className="subsection-feature-media">
              <Img src={feature.image} alt="" loading="lazy" />
              <div className="subsection-cap-media-shade" />
            </div>
            <div className="subsection-feature-copy">
              <div className="eyebrow">{feature.eyebrow}</div>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
              <ul>{feature.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              <Link to={feature.to} className="button-primary" data-testid="subsection-feature-link">
                {feature.cta} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 4c. RELATED LINKS */}
      {related && (
        <section className="subsection-related" data-testid="subsection-related">
          <div className="section-heading">
            <div className="eyebrow">{related.eyebrow}</div>
            <h2>{related.heading}</h2>
          </div>
          <ul className="related-links">
            {related.links.map((l) => (
              <li key={l.to}><Link to={l.to}>{l.label} <ArrowUpRight size={15} /></Link></li>
            ))}
          </ul>
        </section>
      )}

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
