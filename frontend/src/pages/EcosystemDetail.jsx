import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import Img from "@/components/Img";
import CompanyLogo from "@/components/CompanyLogo";
import { TalkToOjasButton } from "@/components/ContactDialog";
import usePageTitle from "@/lib/usePageTitle";
import { ECOSYSTEM, ECOSYSTEM_DISCLAIMER, getCompany } from "@/data/ecosystem";

export default function EcosystemDetail() {
  const { slug } = useParams();
  const company = getCompany(slug);
  usePageTitle(
    company ? `${company.name} – Technology Ecosystem` : "Technology Ecosystem",
    company ? `${company.name}: ${company.tagline}` : undefined,
  );
  if (!company) return <Navigate to="/ecosystem" replace />;

  const index = ECOSYSTEM.findIndex((c) => c.slug === slug);
  const next = ECOSYSTEM[(index + 1) % ECOSYSTEM.length];
  const prev = ECOSYSTEM[(index - 1 + ECOSYSTEM.length) % ECOSYSTEM.length];

  return (
    <div className="ecosystem-detail" data-testid="ecosystem-detail">
      <section className="ecosystem-detail-hero">
        <div className="ecosystem-detail-copy">
          <Link to="/ecosystem" className="back-link" data-testid="ecosystem-back"><ArrowLeft size={15} /> All ecosystem companies</Link>
          <div className="eyebrow">{company.category}</div>
          <div className="ecosystem-detail-logo"><CompanyLogo slug={company.slug} name={company.name} /></div>
          <h1>{company.name}</h1>
          <p className="ecosystem-detail-tagline">{company.tagline}</p>
          <div className="hero-actions-inline">
            <a className="button-primary" href={company.website} target="_blank" rel="noopener noreferrer" data-testid="ecosystem-website">
              Official website <ExternalLink size={16} />
            </a>
            {company.link && <Link className="button-outline" to={company.link.to}>{company.link.label} <ArrowRight size={16} /></Link>}
          </div>
        </div>
        <div className="ecosystem-detail-media">
          <Img src={company.images[0]} alt={`${company.name} technology illustration`} loading="eager" />
        </div>
      </section>

      <section className="ecosystem-detail-body">
        <div className="ecosystem-detail-main">
          <h2>Company overview</h2>
          <p>{company.overview}</p>
          <h2>Technologies &amp; industrial use</h2>
          <p>{company.technologies}</p>
          <div className="ecosystem-detail-domains">
            {company.domains.map((d) => <span key={d}>{d}</span>)}
          </div>
          <figure className="ecosystem-detail-figure">
            <Img src={company.images[1]} alt={`${company.name} related industrial application`} loading="lazy" />
          </figure>
        </div>
        <aside className="ecosystem-detail-side">
          <div className="ecosystem-panel">
            <h3>Products &amp; platforms</h3>
            <ul>{company.products.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div className="ecosystem-panel">
            <h3>Industrial applications</h3>
            <ul>{company.applications.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </aside>
      </section>

      <p className="ecosystem-disclaimer ecosystem-disclaimer-detail">{ECOSYSTEM_DISCLAIMER}</p>

      <nav className="ecosystem-pager" aria-label="More ecosystem companies">
        <Link to={`/ecosystem/${prev.slug}`}><ArrowLeft size={16} /> {prev.name}</Link>
        <Link to="/ecosystem">All companies</Link>
        <Link to={`/ecosystem/${next.slug}`}>{next.name} <ArrowRight size={16} /></Link>
      </nav>

      <section className="subsection-cta">
        <div className="subsection-cta-inner">
          <div>
            <div className="eyebrow">Let’s build</div>
            <h2>Planning an industrial technology project?</h2>
            <p>Talk to OJAS about integrating {company.name} technology with your automation, data and AI roadmap.</p>
          </div>
          <TalkToOjasButton className="button-primary" testId="ecosystem-detail-contact">Talk to OJAS <ArrowUpRight size={16} /></TalkToOjasButton>
        </div>
      </section>
    </div>
  );
}
