import Img from "@/components/Img";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  Bot,
  Cpu,
  Sparkles,
  Beaker,
  FlaskConical,
  ShieldCheck,
  Rocket,
} from "lucide-react";
import { TalkToOjasButton } from "@/components/ContactDialog";

const researchAreas = [
  {
    name: "Physical AI",
    path: "/rd-innovation/physical-ai",
    icon: BrainCircuit,
    description:
      "Foundational models that perceive, reason and act across sensors, actuators and real-world environments.",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Autonomous Robotics",
    path: "/rd-innovation/autonomous-robotics",
    icon: Bot,
    description:
      "Motion planning, manipulation and multi-agent coordination for robots deployed in production settings.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Humanoid Systems",
    path: "/rd-innovation/humanoid-training",
    icon: Cpu,
    description:
      "Training and simulation pipelines for humanoid platforms — from teleoperation to whole-body policies.",
    image:
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Emerging Technologies",
    path: "/rd-innovation/emerging-technologies",
    icon: Sparkles,
    description:
      "Frontier work across edge AI, neuromorphic compute, sensor fusion and next-generation autonomy stacks.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  },
];

const approach = [
  {
    icon: Beaker,
    label: "Research",
    description:
      "Deep exploration of the frontier — grounded in first principles and industrial reality.",
  },
  {
    icon: FlaskConical,
    label: "Experiment",
    description:
      "Rapid, hands-on prototyping across simulation, hardware and real environments.",
  },
  {
    icon: ShieldCheck,
    label: "Validate",
    description:
      "Rigorous testing against safety, reliability and production-grade performance targets.",
  },
  {
    icon: Rocket,
    label: "Deploy",
    description:
      "Move from lab to line — with partners, in production, at scale.",
  },
];

export default function RdInnovationOverview() {
  return (
    <div className="rd-page" data-testid="rd-innovation-page">
      {/* INTRO */}
      <section className="rd-intro" data-testid="rd-intro">
        <div className="eyebrow">R&amp;D / Innovation</div>
        <h1>
          Exploring <span>what comes next.</span>
        </h1>
        <p>
          OJAS research spans Physical AI, autonomous systems, robotics and the
          emerging technologies shaping the next decade of industry. We work at
          the edge of what is possible — and bring the useful parts into
          production.
        </p>
      </section>

      {/* RESEARCH AREAS */}
      <section className="rd-areas" data-testid="rd-areas">
        <div className="rd-area-grid">
          {researchAreas.map(({ name, path, icon: Icon, description, image }, index) => (
            <Link
              to={path}
              key={path}
              className="rd-area-card"
              data-testid={`rd-area-card-${index}`}
            >
              <div className="rd-area-media">
                <Img src={image} alt={`${name} preview`} loading="lazy" />
                <div className="rd-area-media-shade" />
                <span className="rd-area-index">0{index + 1}</span>
                <span className="rd-area-icon">
                  <Icon size={18} />
                </span>
              </div>
              <div className="rd-area-body">
                <h3>{name}</h3>
                <p>{description}</p>
                <span className="card-link">
                  Explore <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* INNOVATION APPROACH */}
      <section className="rd-approach" data-testid="rd-approach">
        <div className="rd-approach-heading">
          <div className="eyebrow">Innovation approach</div>
          <h2>
            From frontier idea to <span>production system.</span>
          </h2>
        </div>
        <div className="rd-approach-flow">
          {approach.map(({ icon: Icon, label, description }, index) => (
            <div className="rd-approach-step" key={label} data-testid={`rd-approach-step-${label.toLowerCase()}`}>
              <span className="rd-approach-index">0{index + 1}</span>
              <div className="rd-approach-icon">
                <Icon size={22} />
              </div>
              <h3>{label}</h3>
              <p>{description}</p>
              {index < approach.length - 1 && (
                <ArrowRight className="rd-approach-arrow" size={20} aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="rd-cta" data-testid="rd-cta">
        <div className="rd-cta-inner">
          <div>
            <div className="eyebrow">Partner with research</div>
            <h2>
              Building the next generation of <span>intelligent systems.</span>
            </h2>
            <p>
              Collaborate with the OJAS research team on joint programs, applied
              studies and long-horizon deployments in Physical AI.
            </p>
          </div>
          <TalkToOjasButton className="button-primary" testId="rd-cta-contact">
            Talk to OJAS <ArrowRight size={17} />
          </TalkToOjasButton>
        </div>
      </section>
    </div>
  );
}
