import Img from "@/components/Img";
import { Link } from "react-router-dom";
import { TalkToOjasButton } from "@/components/ContactDialog";
import {
  ArrowRight,
  BrainCircuit,
  Factory,
  Eye,
  Gauge,
  ShieldCheck,
  Waypoints,
  Zap,
} from "lucide-react";

const solutions = [
  {
    name: "Physical AI",
    path: "/solutions/physical-ai",
    tag: "Autonomy & Robotics",
    icon: BrainCircuit,
    description:
      "Perception, decision and action for robots, humanoids and autonomous machines in the real world.",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Smart Factory",
    path: "/solutions/smart-factory",
    tag: "Industry 4.0",
    icon: Factory,
    description:
      "Connect every line and machine into one intelligent, adaptive factory — from shopfloor to enterprise.",
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "AI Quality Inspection",
    path: "/solutions/ai-quality-inspection",
    tag: "Vision Systems",
    icon: Eye,
    description:
      "Sub-second defect and anomaly detection on live production lines — with human-grade accuracy.",
    image:
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Predictive Operations",
    path: "/solutions/predictive-operations",
    tag: "Analytics & Forecasting",
    icon: Gauge,
    description:
      "Move from reactive to predictive — anticipate failures, demand and load before they impact the plant.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Worker Safety",
    path: "/solutions/worker-safety",
    tag: "Safety Intelligence",
    icon: ShieldCheck,
    description:
      "Real-time hazard, PPE and proximity awareness — protecting workforces without slowing operations.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Autonomous Material Movement",
    path: "/solutions/autonomous-material-movement",
    tag: "AGV / AMR",
    icon: Waypoints,
    description:
      "Coordinate AMRs, forklifts and conveyors as one adaptive fleet across warehouses and yards.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Energy Intelligence",
    path: "/solutions/energy-intelligence",
    tag: "Grid & Assets",
    icon: Zap,
    description:
      "Unify substations, solar arrays and battery assets into one control and telemetry plane.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
  },
];

const industries = [
  "Automotive & EV",
  "Electronics & Semiconductor",
  "Pharmaceutical",
  "Manufacturing",
  "Energy & Utilities",
  "Food & Beverage",
];

export default function SolutionsOverview() {
  return (
    <div className="solutions-page" data-testid="solutions-overview-page">
      {/* INTRO */}
      <section className="solutions-intro" data-testid="solutions-intro">
        <div className="eyebrow">Our Solutions</div>
        <h1>
          Intelligence built for <span>real-world challenges.</span>
        </h1>
        <p>
          Purpose-built solutions that turn OJAS platforms into measurable
          outcomes on the ground — safer workplaces, smarter factories, more
          resilient operations. Each solution is composable, deployable and
          designed to scale.
        </p>
      </section>

      {/* SOLUTION CARDS */}
      <section className="solutions-grid-section" data-testid="solutions-grid-section">
        <div className="solution-image-grid">
          {solutions.map(({ name, path, tag, icon: Icon, description, image }, index) => (
            <Link
              to={path}
              key={path}
              className="solution-image-card"
              data-testid={`solution-card-${index}`}
            >
              <div className="solution-card-media">
                <Img src={image} alt={`${name} preview`} loading="lazy" />
                <div className="solution-card-media-shade" />
                <span className="solution-card-index">0{index + 1}</span>
                <span className="solution-card-icon">
                  <Icon size={18} />
                </span>
              </div>
              <div className="solution-card-body">
                <span className="solution-card-tag">{tag}</span>
                <h3>{name}</h3>
                <p>{description}</p>
                <span className="card-link">
                  Explore solution <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="solutions-industries" data-testid="solutions-industries">
        <div className="solutions-industries-heading">
          <div className="eyebrow">Industries we serve</div>
          <h2>
            Deployed where <span>complexity is highest.</span>
          </h2>
        </div>
        <ul className="industries-list">
          {industries.map((industry, index) => (
            <li key={industry} data-testid={`industry-${index}`}>
              <span className="industries-number">0{index + 1}</span>
              <span className="industries-name">{industry}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FINAL CTA */}
      <section className="solutions-cta" data-testid="solutions-cta">
        <div className="solutions-cta-inner">
          <div>
            <div className="eyebrow">Ready to explore?</div>
            <h2>
              Have a challenge <span>worth solving?</span>
            </h2>
            <p>
              Bring us the operational problem you&rsquo;re stuck on. We&rsquo;ll
              show you the fastest path from a working prototype to a deployed
              solution.
            </p>
          </div>
          <TalkToOjasButton
            className="button-primary"
            testId="solutions-cta-contact"
          >
            Talk to OJAS <ArrowRight size={17} />
          </TalkToOjasButton>
        </div>
      </section>
    </div>
  );
}
