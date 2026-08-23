import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { TalkToOjasButton } from "@/components/ContactDialog";
import { CaseStudyCard } from "@/components/CaseStudiesSection";
import { getCaseStudyBySlug, getCaseStudies } from "@/data/industryCaseStudies";

// Reusable, data-driven case-study detail template. One component powers every
// /case-studies/<slug> page. Longer Challenge / Solution / Business Impact copy
// renders from study.sections when available; otherwise the approved short
// description is shown (no invented content).
export default function CaseStudyDetail() {
  const { slug } = useParams();
  const found = getCaseStudyBySlug(slug);
  if (!found) return <Navigate to="/" replace />;

  const { study, groupSlug, groupLabel } = found;
  const related = (getCaseStudies(groupSlug)?.items || [])
    .filter((s) => s.slug !== slug)
    .slice(0, 3);
  const sections = Array.isArray(study.sections) ? study.sections : [];

  return (
    <div className="case-detail" data-testid="case-detail-page">
      {/* HERO */}
      <section className="case-detail-hero" data-testid="case-detail-hero">
        <div className="case-detail-hero-media" aria-hidden="true">
          <img src={study.image} alt="" loading="eager" />
          <div className="case-detail-hero-grid" />
          <div className="case-detail-hero-shade" />
        </div>
        <div className="case-detail-hero-content">
          <Link to={`/industries/${groupSlug}`} className="case-detail-back" data-testid="case-detail-back">
            <ArrowLeft size={15} /> {groupLabel}
          </Link>
          <div className="case-detail-eyebrow" data-testid="case-detail-eyebrow">
            Case Study {study.number} · {study.sector}
          </div>
          <h1 data-testid="case-detail-title">{study.title}</h1>
          <div className="case-study-tags case-detail-tags">
            {study.focus.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* OVERVIEW + optional Challenge / Solution / Business Impact */}
      <section className="case-detail-body" data-testid="case-detail-body">
        <div className="tech-section-label">Overview</div>
        <p className="case-detail-lead">{study.description}</p>
        {sections.map((sec) => (
          <div className="case-detail-block" key={sec.label}>
            <div className="tech-section-label">{sec.label}</div>
            <p>{sec.body}</p>
          </div>
        ))}
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="case-detail-related" data-testid="case-detail-related">
          <div className="section-heading">
            <div className="eyebrow">More from {groupLabel}</div>
            <h2>Related case studies.</h2>
          </div>
          <div className="case-study-grid">
            {related.map((s) => (
              <CaseStudyCard key={s.slug} study={s} />
            ))}
          </div>
        </section>
      )}

      {/* CTA (reuses existing subsection CTA styling) */}
      <section className="subsection-cta" data-testid="case-detail-cta">
        <div className="subsection-cta-inner">
          <div>
            <div className="eyebrow">Let&rsquo;s build</div>
            <h2>Explore what this looks like for you.</h2>
            <p>Bring us your operational challenge — our team will help you shape the right approach.</p>
          </div>
          <TalkToOjasButton className="button-primary" testId="case-detail-cta-contact">
            Talk to OJAS <ArrowUpRight size={16} />
          </TalkToOjasButton>
        </div>
      </section>
    </div>
  );
}
