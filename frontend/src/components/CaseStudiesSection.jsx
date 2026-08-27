import Img from "@/components/Img";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getCaseStudies } from "@/data/industryCaseStudies";

// Reusable card used both in the section grid and on the detail page's
// "related" strip. One card component — no per-study components.
export function CaseStudyCard({ study, featured = false }) {
  const { slug, number, sector, title, focus, description } = study;
  return (
    <Link
      to={`/case-studies/${slug}`}
      className={`case-study-card ${featured ? "case-study-card-featured" : ""}`}
      data-testid={`case-study-card-${slug}`}
    >
      <div className="case-study-media">
        <Img src={study.image} alt="" loading="lazy" />
        <div className="case-study-shade" />
        <span className="case-study-number">{number}</span>
        <span className="case-study-sector">{sector}</span>
      </div>
      <div className="case-study-body">
        <h3>{title}</h3>
        <div className="case-study-tags">
          {focus.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <p>{description}</p>
        <span className="card-link case-study-link">
          Explore Case Study <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  );
}

// Reusable, data-driven Case Studies section for Industry Group Overview pages.
// Reads by group slug; renders nothing when a group has no case studies (so it
// safely no-ops on Technologies group pages).
export default function CaseStudiesSection({ groupSlug }) {
  const data = getCaseStudies(groupSlug);
  if (!data || !data.items || data.items.length === 0) return null;

  const [featured, ...rest] = data.items;

  return (
    <section className="case-studies-section" data-testid="case-studies-section">
      <div className="section-heading">
        <div className="eyebrow">Case Studies</div>
        <h2>Proof in practice.</h2>
      </div>

      <CaseStudyCard study={featured} featured />

      {rest.length > 0 && (
        <div className="case-study-grid">
          {rest.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      )}
    </section>
  );
}
