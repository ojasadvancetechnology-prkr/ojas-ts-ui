import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import CaseStudiesSection from "@/components/CaseStudiesSection";

// Reusable group overview page. Same visual language as the Platforms overview:
// intro + image-card grid + closing CTA. One component powers every group under
// /industries and /technologies.
export default function TaxonomyGroupOverview({ nav }) {
  const { groupSlug } = useParams();
  const group = nav.groups.find((g) => g.slug === groupSlug);
  if (!group) return <Navigate to={nav.overview.path} replace />;

  return (
    <div className="taxonomy-group-page" data-testid="taxonomy-group-page">
      <section className="taxonomy-group-intro" data-testid="taxonomy-group-intro">
        <div className="eyebrow">
          {nav.section} · <span>{group.label}</span>
        </div>
        <h1 data-testid="taxonomy-group-title">
          {group.label}<span>.</span>
        </h1>
        <p>{group.tagline}</p>
      </section>

      <section className="taxonomy-group-grid-section" data-testid="taxonomy-group-grid-section">
        <div className="taxonomy-group-grid">
          {group.items.map((item, index) => (
            <Link
              to={`${nav.overview.path}/${group.slug}/${item.slug}`}
              key={item.slug}
              className="taxonomy-image-card"
              data-testid={`taxonomy-card-${item.slug}`}
            >
              <div className="taxonomy-image-card-media">
                <img src={item.image} alt="" loading="lazy" />
                <div className="taxonomy-image-card-shade" />
                <span className="taxonomy-image-card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="taxonomy-image-card-body">
                <span className="taxonomy-image-card-tag">{item.tag}</span>
                <h3>{item.label}</h3>
                <p>{item.description}</p>
                <span className="card-link" data-testid={`taxonomy-explore-${item.slug}`}>
                  Explore <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Reusable, data-driven Case Studies section. Renders only for Industry
          groups that have approved case studies; a no-op for Technologies. */}
      {nav.section === "Industries" && <CaseStudiesSection groupSlug={group.slug} />}

      <section className="taxonomy-group-cta" data-testid="taxonomy-group-cta">
        <div className="taxonomy-group-cta-inner">
          <div>
            <div className="eyebrow">Ready to build?</div>
            <h2>
              Bring the challenge, <span>we&rsquo;ll bring the platforms.</span>
            </h2>
          </div>
          <Link to="/contact" className="button-primary" data-testid="taxonomy-group-cta-contact">
            Talk to OJAS <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
