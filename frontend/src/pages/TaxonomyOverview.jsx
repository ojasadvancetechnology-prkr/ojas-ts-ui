import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

// Reusable top-level overview page for /industries and /technologies:
// shows all groups as cards; each card links to the group overview page.
export default function TaxonomyOverview({ nav, title, tagline }) {
  return (
    <div className="taxonomy-overview-page" data-testid="taxonomy-overview-page">
      <section className="taxonomy-overview-intro" data-testid="taxonomy-overview-intro">
        <div className="eyebrow">{nav.section}</div>
        <h1>
          {title.head} <span>{title.accent}</span>
        </h1>
        <p>{tagline}</p>
      </section>

      <section className="taxonomy-overview-grid-section">
        <div className="taxonomy-overview-grid">
          {nav.groups.map((group, index) => (
            <Link
              to={`${nav.overview.path}/${group.slug}`}
              key={group.slug}
              className="taxonomy-overview-card"
              data-testid={`taxonomy-overview-card-${group.slug}`}
            >
              <div>
                <span className="taxonomy-overview-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{group.label}</h3>
                <p>
                  {group.items.length} {group.items.length === 1 ? "focus area" : "focus areas"}
                </p>
              </div>
              <span className="card-link">
                Explore group <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="taxonomy-overview-cta">
        <div className="taxonomy-overview-cta-inner">
          <div>
            <div className="eyebrow">Not sure where to start?</div>
            <h2>
              Let&rsquo;s find the right <span>fit together.</span>
            </h2>
          </div>
          <Link to="/contact" className="button-primary" data-testid="taxonomy-overview-cta-contact">
            Talk to OJAS <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
