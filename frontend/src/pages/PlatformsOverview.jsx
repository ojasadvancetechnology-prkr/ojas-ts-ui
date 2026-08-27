import Img from "@/components/Img";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Network, Eye, Gauge, Sparkles, Waypoints, Zap, Truck, CheckCircle2 } from "lucide-react";
import { TalkToOjasButton } from "@/components/ContactDialog";

const platforms = [
  {
    name: "OJAS Connect",
    short: "CONNECT",
    path: "/platforms/connect",
    tag: "Distributed Infrastructure",
    icon: Network,
    description: "Secure infrastructure to connect, monitor and orchestrate distributed systems across sites.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "OJAS Vision",
    short: "VISION",
    path: "/platforms/vision",
    tag: "Real-time Perception",
    icon: Eye,
    description: "Computer vision engineered for detection, inspection and spatial analytics in the physical world.",
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "OJAS Insight",
    short: "INSIGHT",
    path: "/platforms/insight",
    tag: "Operational Analytics",
    icon: Gauge,
    description: "Turn operational data streams into decisions your teams and machines can act on.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "OJAS Predict",
    short: "PREDICT",
    path: "/platforms/predict",
    tag: "Predictive Intelligence",
    icon: Sparkles,
    description: "Move from reactive to predictive — anticipate failures, demand and shifts before they arrive.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "OJAS Twin",
    short: "TWIN",
    path: "/platforms/twin",
    tag: "Simulated Environments",
    icon: Waypoints,
    description: "Model complex physical environments in high fidelity before you change them in the real world.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "OJAS Edge",
    short: "EDGE",
    path: "/platforms/edge",
    tag: "On-device Compute",
    icon: Zap,
    description: "Bring intelligence closer to the machines, people and places that need it most.",
    image: "https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "OJAS Fleet",
    short: "FLEET",
    path: "/platforms/fleet",
    tag: "Autonomous Coordination",
    icon: Truck,
    description: "Coordinate robots, vehicles and mobile assets as a single, adaptive autonomous fleet.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
  },
];

const visionCapabilities = [
  "Sub-second defect and anomaly detection on live production lines",
  "Multi-camera spatial understanding for people, machines and material",
  "Edge-ready models that run reliably in industrial environments",
  "Continuous learning from your operations, not generic datasets",
];

export default function PlatformsOverview() {
  return (
    <div className="platforms-page" data-testid="platforms-overview-page">
      <section className="platforms-intro" data-testid="platforms-intro">
        <div className="eyebrow">Our Platforms</div>
        <h1>
          Technology that connects <span>intelligence</span> to the real world.
        </h1>
        <p>
          A modular stack of OJAS platforms — built to sense, decide and act across physical
          operations. Composable pieces you can deploy independently or as one system.
        </p>
      </section>

      <section className="platforms-grid-section" data-testid="platforms-grid-section">
        <div className="platform-image-grid">
          {platforms.map(({ name, short, path, tag, icon: Icon, description, image }, index) => (
            <Link
              to={path}
              key={path}
              className="platform-image-card"
              data-testid={`platform-card-${short.toLowerCase()}`}
            >
              <div className="platform-card-media">
                <Img src={image} alt={`${name} preview`} loading="lazy" />
                <div className="platform-card-media-shade" />
                <span className="platform-card-index">0{index + 1}</span>
                <span className="platform-card-icon">
                  <Icon size={18} />
                </span>
              </div>
              <div className="platform-card-body">
                <span className="platform-card-tag">{tag}</span>
                <h3>{name}</h3>
                <p>{description}</p>
                <span className="card-link">
                  Explore platform <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="platforms-featured" data-testid="platforms-featured-vision">
        <div className="platforms-featured-media" aria-hidden="true">
          <Img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=80"
            alt=""
          />
          <div className="platforms-featured-shade" />
        </div>
        <div className="platforms-featured-content">
          <div className="eyebrow">Featured Platform · OJAS Vision</div>
          <h2>
            Sight that <span>understands</span> the physical world.
          </h2>
          <p>
            OJAS Vision is a production-grade perception platform, built for the messy realities
            of factories, warehouses and industrial sites. It sees what matters, in real time —
            and hands that understanding to the systems and teams that act on it.
          </p>
          <ul className="platforms-featured-list">
            {visionCapabilities.map((item) => (
              <li key={item}>
                <CheckCircle2 size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="platforms-featured-actions">
            <Link to="/platforms/vision" className="button-primary" data-testid="featured-explore-vision">
              Explore OJAS Vision <ArrowRight size={16} />
            </Link>
            <Link to="/platforms" className="button-outline" data-testid="featured-all-platforms">
              All platforms <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="platforms-cta" data-testid="platforms-cta">
        <div className="platforms-cta-inner">
          <div>
            <div className="eyebrow">Ready to build?</div>
            <h2>
              Talk to the team behind <span>OJAS</span>.
            </h2>
            <p>
              Bring us the hardest problem in your physical operations. We&rsquo;ll show you the
              platforms — and the path from prototype to production.
            </p>
          </div>
          <TalkToOjasButton className="button-primary" testId="platforms-cta-contact">
            Talk to OJAS <ArrowRight size={17} />
          </TalkToOjasButton>
        </div>
      </section>
    </div>
  );
}
