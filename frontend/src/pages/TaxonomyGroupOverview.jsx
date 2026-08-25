import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import CaseStudiesSection from "@/components/CaseStudiesSection";

export default function TaxonomyGroupOverview({ nav }) {
  const { groupSlug } = useParams();
  const group = nav.groups.find((g) => g.slug === groupSlug);

  if (!group) {
    return <Navigate to={nav.overview.path} replace />;
  }

  return (
    <div
      className="taxonomy-group-page"
      data-testid="taxonomy-group-page"
    >
      {/* =====================================================
          HERO
          ===================================================== */}
      <section
        className="taxonomy-group-hero"
        data-testid="taxonomy-group-intro"
      >
        <div className="taxonomy-group-hero-inner">
          <div className="taxonomy-group-hero-copy">
        
            <h1 data-testid="taxonomy-group-title">
              {group.label}
              <span>.</span>
            </h1>

            <div className="eyebrow">
              {group.comment}
            </div>

            <p className="taxonomy-group-hero-description">
              {group.tagline}
            </p>
          </div>

          <div className="taxonomy-group-hero-visual" aria-hidden="true">
            <div className="taxonomy-hero-grid" />

            <div className="taxonomy-hero-orbit taxonomy-hero-orbit-one" />
            <div className="taxonomy-hero-orbit taxonomy-hero-orbit-two" />

            <div className="taxonomy-hero-core">
              <span>OJAS</span>
              <small>INTELLIGENCE IN MOTION</small>
            </div>

            <div className="taxonomy-hero-node taxonomy-hero-node-one" />
            <div className="taxonomy-hero-node taxonomy-hero-node-two" />
            <div className="taxonomy-hero-node taxonomy-hero-node-three" />

            <div className="taxonomy-hero-status">
              <span />
              REAL-WORLD SYSTEMS
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CAPABILITIES
          ===================================================== */}
      <section
        className="taxonomy-group-grid-section"
        data-testid="taxonomy-group-grid-section"
      >
        <div className="taxonomy-group-section-header">
          <div>
            <div className="eyebrow">Capabilities</div>

            <h2>
              Built for the
              <span> real world.</span>
            </h2>
          </div>

          <p>
            Explore the technologies and solutions OJAS brings
            together to solve complex industrial challenges.
          </p>
        </div>

        <div className="taxonomy-group-grid">
          {group.items.map((item, index) => (
            <Link
              to={`${nav.overview.path}/${group.slug}/${item.slug}`}
              key={item.slug}
              className="taxonomy-image-card"
              data-testid={`taxonomy-card-${item.slug}`}
            >
              <div className="taxonomy-image-card-media">
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                />

                <div className="taxonomy-image-card-shade" />

                <span className="taxonomy-image-card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="taxonomy-image-card-arrow">
                  <ArrowUpRight size={17} />
                </span>
              </div>

              <div className="taxonomy-image-card-body">
                <span className="taxonomy-image-card-tag">
                  {item.tag}
                </span>

                <h3>{item.label}</h3>

                <p>{item.description}</p>

                <span
                  className="card-link"
                  data-testid={`taxonomy-explore-${item.slug}`}
                >
                  Explore capability
                  <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================
          CASE STUDIES
          ===================================================== */}
      {nav.section === "Industries" && (
        <CaseStudiesSection groupSlug={group.slug} />
      )}

      {/* =====================================================
          CTA
          ===================================================== */}
      <section
        className="taxonomy-group-cta"
        data-testid="taxonomy-group-cta"
      >
        <div className="taxonomy-group-cta-inner">
          <div>
            <div className="eyebrow">Have a challenge?</div>

            <h2>
              Bring the problem.
              <span> Build what comes next.</span>
            </h2>

            <p>
              Tell us what you're trying to move, sense,
              automate or make autonomous.
            </p>
          </div>

          <Link
            to="/contact"
            className="button-primary"
            data-testid="taxonomy-group-cta-contact"
          >
            Talk to OJAS
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}