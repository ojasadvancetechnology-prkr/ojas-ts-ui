import Img from "@/components/Img";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight, ArrowLeft, AlertTriangle, Lightbulb, CheckCircle2, Cpu } from "lucide-react";
import { TalkToOjasButton } from "@/components/ContactDialog";
import { CaseStudyCard } from "@/components/CaseStudiesSection";
import { getCaseStudyBySlug, getCaseStudies } from "@/data/industryCaseStudies";

// Reusable, data-driven case-study detail template. One component powers every
// /case-studies/<slug> page. Challenge / Solution / Business Impact / Technology
// Stack render from the study record when available; otherwise the approved
// short description is shown (no invented content).
export default function CaseStudyDetail() {
  const { slug } = useParams();
  const found = getCaseStudyBySlug(slug);
  if (!found) return <Navigate to="/" replace />;

  const { study, groupSlug, groupLabel } = found;
  const related = (getCaseStudies(groupSlug)?.items || [])
    .filter((s) => s.slug !== slug)
    .slice(0, 3);
  const impact = Array.isArray(study.impact) ? study.impact : [];
  const technologies = Array.isArray(study.technologies) ? study.technologies : [];

  return (
    <div className="case-detail" data-testid="case-detail-page">
      {/* HERO */}
      <section className="case-detail-hero" data-testid="case-detail-hero">
        <div className="case-detail-hero-media" aria-hidden="true">
          <Img src={study.image} alt="" loading="eager" />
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

        {(study.challenge || study.solution) && (
          <div className="case-detail-columns">
            {study.challenge && (
              <div className="case-detail-panel">
                <div className="case-detail-panel-icon case-detail-panel-icon-warn">
                  <AlertTriangle size={20} />
                </div>
                <h3>The Challenge</h3>
                <p>{study.challenge}</p>
              </div>
            )}
            {study.solution && (
              <div className="case-detail-panel">
                <div className="case-detail-panel-icon">
                  <Lightbulb size={20} />
                </div>
                <h3>OJAS Solution</h3>
                <p>{study.solution}</p>
              </div>
            )}
          </div>
        )}

        {impact.length > 0 && (
          <div className="case-detail-block">
            <div className="tech-section-label">Business Impact</div>
            <div className="case-detail-impact-grid">
              {impact.map((point) => (
                <div className="case-detail-impact-item" key={point}>
                  <CheckCircle2 size={17} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {technologies.length > 0 && (
          <div className="case-detail-block">
            <div className="case-detail-tech-panel">
              <div className="case-detail-panel-icon">
                <Cpu size={20} />
              </div>
              <div>
                <div className="tech-section-label">Technology Stack</div>
                <div className="case-study-tags case-detail-tags">
                  {technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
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
