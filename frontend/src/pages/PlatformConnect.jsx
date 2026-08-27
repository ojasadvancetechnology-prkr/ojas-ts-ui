import Img from "@/components/Img";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Radio,
  Activity,
  Database,
  Cpu,
  Factory,
  Truck,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { TalkToOjasButton } from "@/components/ContactDialog";

const capabilities = [
  {
    icon: Radio,
    title: "Industrial Connectivity",
    description:
      "Bring PLCs, SCADA, robotics and legacy field devices onto one secure fabric — wired, wireless and cellular.",
    points: ["OPC-UA · MQTT · Modbus · CAN", "Private 5G / LoRa / Wi-Fi 6 ready"],
  },
  {
    icon: Activity,
    title: "Real-Time Monitoring",
    description:
      "Millisecond telemetry from every asset, streamed and enriched at the edge before it hits your dashboards.",
    points: ["Sub-100ms end-to-end pipelines", "Live health, load and utilisation"],
  },
  {
    icon: Database,
    title: "Data Integration",
    description:
      "Unify machine, MES and enterprise data into a single, schema-aware stream your teams can actually use.",
    points: ["Native connectors for ERP & MES", "Historian and lakehouse sinks"],
  },
  {
    icon: Cpu,
    title: "Device Management",
    description:
      "Zero-touch onboarding, secure OTA updates and policy-driven control across thousands of distributed assets.",
    points: ["Zero-trust device identity", "Fleet-wide config & firmware rollout"],
  },
];

const useCases = [
  {
    icon: Factory,
    label: "Smart Factories",
    title: "Connect every line, every shift",
    description:
      "Stream real-time production, quality and downtime data from every cell into one operational view.",
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=80",
  },
  {
    icon: Zap,
    label: "Energy & Utilities",
    title: "Grid-scale visibility",
    description:
      "Bring substations, solar arrays and battery assets into a unified control and telemetry plane.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
  },
  {
    icon: Truck,
    label: "Logistics & Warehousing",
    title: "Every asset, one network",
    description:
      "Track AMRs, forklifts, conveyors and gates on a single, low-latency mesh — indoors and outdoors.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80",
  },
];

const overviewHighlights = [
  "Vendor-neutral fabric that speaks to every controller and cloud",
  "Edge-first design — deterministic where it matters, elastic where it doesn't",
  "Security baked in: zero-trust identity, encrypted transport, audit-ready logs",
];

export default function PlatformConnect() {
  return (
    <div className="connect-page" data-testid="platform-connect-page">
      {/* HERO */}
      <section className="connect-hero" data-testid="connect-hero">
        <div className="connect-hero-media" aria-hidden="true">
          <Img
            src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=1800&q=80"
            alt=""
          />
          <div className="connect-hero-shade" />
        </div>
        <div className="connect-hero-content">
          <div className="eyebrow" data-testid="connect-hero-eyebrow">
            OJAS Platform · Connect
          </div>
          <h1 data-testid="connect-hero-title">
            Connect every machine. <br />
            Every system. <span>Every signal.</span>
          </h1>
          <p data-testid="connect-hero-description">
            OJAS Connect is the industrial fabric that unifies distributed
            assets, control systems and enterprise data — securely, in real
            time, at scale.
          </p>
          <div className="connect-hero-actions">
            <TalkToOjasButton
              className="button-primary"
              testId="connect-hero-cta"
            >
              Talk to OJAS <ArrowRight size={16} />
            </TalkToOjasButton>
            {/* <Link
              to="/platforms"
              className="button-outline"
              data-testid="connect-hero-back"
            >
              All platforms <ArrowUpRight size={16} />
            </Link> */}
          </div>
        </div>
        <div className="connect-hero-meta" data-testid="connect-hero-meta">
          <span>01</span>
          <span>OJAS / CONNECT · INDUSTRIAL FABRIC</span>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="connect-overview" data-testid="connect-overview">
        <div className="connect-overview-media">
          <Img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80"
            alt="OJAS Connect industrial infrastructure"
            loading="lazy"
          />
          <div className="connect-overview-media-frame" />
        </div>
        <div className="connect-overview-content">
          <div className="eyebrow">Overview</div>
          <h2>
            The connective tissue for <span>physical operations.</span>
          </h2>
          <p>
            Most industrial environments run on decades of protocols, vendors
            and silos. OJAS Connect meets that reality — bringing every device,
            controller and enterprise system onto one deterministic fabric, so
            intelligence can flow end to end without friction.
          </p>
          <ul className="connect-overview-list">
            {overviewHighlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="connect-capabilities" data-testid="connect-capabilities">
        <div className="connect-section-heading">
          <div className="eyebrow">Capabilities</div>
          <h2>
            Built to connect, monitor, integrate and manage — <span>everything.</span>
          </h2>
        </div>
        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, title, description, points }, index) => (
            <div
              className="capability-card"
              key={title}
              data-testid={`connect-capability-${index}`}
            >
              <div className="capability-card-top">
                <span className="capability-icon">
                  <Icon size={20} />
                </span>
                <span className="capability-index">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>
                {points.map((point) => (
                  <li key={point}>
                    <span className="capability-bullet" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* USE CASES */}
      <section className="connect-use-cases" data-testid="connect-use-cases">
        <div className="connect-section-heading">
          <div className="eyebrow">Use cases</div>
          <h2>
            Where OJAS Connect <span>goes to work.</span>
          </h2>
        </div>
        <div className="use-case-grid">
          {useCases.map(({ icon: Icon, label, title, description, image }, index) => (
            <article
              className="use-case-card"
              key={title}
              data-testid={`connect-use-case-${index}`}
            >
              <div className="use-case-media">
                <Img src={image} alt={title} loading="lazy" />
                <div className="use-case-media-shade" />
                <span className="use-case-tag">
                  <Icon size={14} /> {label}
                </span>
              </div>
              <div className="use-case-body">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="connect-cta" data-testid="connect-cta">
        <div className="connect-cta-inner">
          <div>
            <div className="eyebrow">Get started</div>
            <h2>
              Ready to connect <span>your operations?</span>
            </h2>
            <p>
              Bring us the sites, systems and signals you need to unify. We&rsquo;ll
              show you the shortest path from disconnected assets to a single,
              intelligent fabric.
            </p>
          </div>
          <TalkToOjasButton
            className="button-primary"
            testId="connect-cta-contact"
          >
            Talk to OJAS <ArrowRight size={17} />
          </TalkToOjasButton>
        </div>
      </section>
    </div>
  );
}
