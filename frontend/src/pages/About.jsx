import Img from "@/components/Img";
import { Link } from "react-router-dom";
import { ArrowRight, Radio, BrainCircuit, Zap, Sparkles, CheckCircle2 } from "lucide-react";
import { TalkToOjasButton } from "@/components/ContactDialog";

const philosophy = [
  {
    icon: Radio,
    label: "Sense",
    description:
      "Perceive the physical world with precision — vision, motion, telemetry and signals fused into one truth.",
  },
  {
    icon: BrainCircuit,
    label: "Think",
    description:
      "Process context in real time and make intelligent decisions that hold up under real-world conditions.",
  },
  {
    icon: Zap,
    label: "Act",
    description:
      "Execute in the physical world with reliability — machines, workflows and safety systems moving as one.",
  },
  {
    icon: Sparkles,
    label: "Evolve",
    description:
      "Learn from every deployment. Each installation makes the next generation of systems measurably better.",
  },
];

const whoWeAreHighlights = [
  "Deep tech research in physical AI, robotics and autonomous systems",
  "Platforms designed for real-world, production-grade deployments",
  "Built with industrial, manufacturing and infrastructure teams",
];

const leadership = [
  {
    name: "Dr. Aarav Menon",
    role: "Founder & Chief Executive",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    bio: "Two decades bridging industrial robotics, autonomy and applied research. Sets the direction for how OJAS turns science into deployed systems.",
  },
  {
    name: "Ishani Rao",
    role: "Chief Technology Officer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    bio: "Architect of the OJAS platform stack. Leads engineering across perception, edge compute and autonomous fleet coordination.",
  },
  {
    name: "Rohan Iyer",
    role: "Head of Research",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    bio: "Drives the R&D agenda across humanoid training, drone analytics and emerging autonomy. Keeps frontier ideas grounded in usefulness.",
  },
  {
    name: "Neha Sharma",
    role: "Head of Deployment",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    bio: "Takes OJAS platforms from prototype to production. Owns the partnership, integration and scale-up motion with industrial customers.",
  },
];

export default function About() {
  return (
    <div className="about-page" data-testid="about-page">
      {/* INTRO */}
      <section className="about-intro" data-testid="about-intro">
        <div className="eyebrow">About OJAS</div>
        <h1>
          Engineering intelligence <span>for the real world.</span>
        </h1>
        <p>
          OJAS is a Physical AI, autonomous systems and R&amp;D company. We
          build the platforms, perception and control systems that move
          industrial operations from reactive to autonomous — grounded in
          continuous research and long-term partnerships with the teams
          deploying them.
        </p>
      </section>

      {/* WHO WE ARE */}
      <section className="about-who" data-testid="about-who">
        <div className="about-who-media">
          <Img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80"
            alt="OJAS industrial engineering team"
            loading="lazy"
          />
          <div className="about-who-media-frame" />
        </div>
        <div className="about-who-content">
          <div className="eyebrow">Who we are</div>
          <h2>
            A research-led team building the <span>connective layer</span> between
            intelligence and machines.
          </h2>
          <p>
            OJAS was founded on a straightforward belief: the biggest gains from
            AI in the next decade will not come from screens — they will come
            from the physical world. Factories, warehouses, energy systems and
            autonomous machines that see clearly, decide quickly and act with
            confidence.
          </p>
          <p>
            We are engineers, researchers and operators building the platforms
            that make that shift real, and partnering with industrial teams to
            put them into production.
          </p>
          <ul className="about-who-list">
            {whoWeAreHighlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className="about-philosophy" data-testid="about-philosophy">
        <div className="about-section-heading">
          <div className="eyebrow">Our philosophy</div>
          <h2>
            Sense. Think. Act. <span>Evolve.</span>
          </h2>
          <p>
            The loop every OJAS system is designed around — the same loop we
            apply to the way our own company learns.
          </p>
        </div>
        <div className="philosophy-flow">
          {philosophy.map(({ icon: Icon, label, description }, index) => (
            <div className="philosophy-step" key={label} data-testid={`philosophy-step-${label.toLowerCase()}`}>
              <span className="philosophy-index">0{index + 1}</span>
              <div className="philosophy-icon">
                <Icon size={22} />
              </div>
              <h3>{label}</h3>
              <p>{description}</p>
              {index < philosophy.length - 1 && (
                <ArrowRight className="philosophy-arrow" size={20} aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* OUR VISION */}
      <section className="about-vision" data-testid="about-vision">
        <div className="about-vision-inner">
          <div className="eyebrow">Our vision</div>
          <h2>
            A world where every physical system is <span>intelligent, aware and improving.</span>
          </h2>
          <p>
            The next generation of infrastructure will not just be connected —
            it will be reasoning. OJAS is building toward that future: production
            environments where every machine, sensor and process contributes to
            a shared understanding of the world, and where autonomy is a feature
            of the system, not an experiment on top of it.
          </p>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="about-leadership" data-testid="about-leadership">
        <div className="about-section-heading">
          <div className="eyebrow">Leadership</div>
          <h2>
            The people behind <span>OJAS.</span>
          </h2>
          <p>
            A compact, senior team spanning research, engineering and industrial
            deployment — with the operating experience to turn ambitious ideas
            into working systems.
          </p>
        </div>
        <div className="leadership-grid">
          {leadership.map(({ name, role, image, bio }, index) => (
            <article className="leader-card" key={name} data-testid={`leader-card-${index}`}>
              <div className="leader-media">
                <Img src={image} alt={`${name}, ${role}`} loading="lazy" />
                <div className="leader-media-shade" />
              </div>
              <div className="leader-body">
                <h3>{name}</h3>
                <span className="leader-role">{role}</span>
                <p>{bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="about-cta" data-testid="about-cta">
        <div className="about-cta-inner">
          <div>
            <div className="eyebrow">Partner with us</div>
            <h2>
              Let&rsquo;s build the <span>future together.</span>
            </h2>
            <p>
              Bring us your hardest problem in physical operations — from the
              first conversation to a working system, we&rsquo;ll walk it with you.
            </p>
          </div>
          <TalkToOjasButton className="button-primary" testId="about-cta-contact">
            Talk to OJAS <ArrowRight size={17} />
          </TalkToOjasButton>
        </div>
      </section>
    </div>
  );
}
