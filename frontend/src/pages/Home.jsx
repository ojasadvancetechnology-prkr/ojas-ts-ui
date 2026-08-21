import { useState } from "react";
import { ArrowRight, ArrowUpRight, BrainCircuit, Eye, Factory, Gauge, Network, Radio, ShieldCheck, Sparkles, Waypoints, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { TalkToOjasButton } from "@/components/ContactDialog";

const platforms = [
  { name: "OJAS Connect", short: "CONNECT", path: "/platforms/connect", icon: Network, description: "Secure infrastructure to connect, monitor and manage distributed systems." },
  { name: "OJAS Vision", short: "VISION", path: "/platforms/vision", icon: Eye, description: "Computer vision for real-time detection, inspection and analytics." },
  { name: "OJAS Insight", short: "INSIGHT", path: "/platforms/insight", icon: Gauge, description: "AI-powered analytics that turns operational data into actionable intelligence." },
  { name: "OJAS Predict", short: "PREDICT", path: "/platforms/predict", icon: Sparkles, description: "See what is coming next and move from reactive to predictive operations." },
  { name: "OJAS Twin", short: "TWIN", path: "/platforms/twin", icon: Waypoints, description: "Model complex environments before you change them in the real world." },
  { name: "OJAS Edge", short: "EDGE", path: "/platforms/edge", icon: Zap, description: "Bring intelligence closer to the machines, people and places that need it." },
];

const solutions = [
  ["Physical AI", "/solutions/physical-ai", BrainCircuit],
  ["Smart Factory", "/solutions/smart-factory", Factory],
  ["AI Quality Inspection", "/solutions/ai-quality-inspection", Eye],
  ["Predictive Operations", "/solutions/predictive-operations", Gauge],
  ["Worker Safety", "/solutions/worker-safety", ShieldCheck],
  ["Autonomous Material Movement", "/solutions/autonomous-material-movement", Waypoints],
];

const faqs = [
  ["What is Physical AI?", "Physical AI is intelligence designed to perceive, decide and act in real-world environments."],
  ["How is OJAS different?", "OJAS connects research, platforms and deployment into one continuous system for real-world outcomes."],
  ["Which industries do you serve?", "We work with industrial, manufacturing, logistics and infrastructure teams facing complex physical operations."],
  ["Do you offer custom solutions?", "Yes. Our platform foundation can be composed around your environment, data and operational goals."],
];

function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  return <div className="home-content" data-testid="home-page">
    <section className="home-hero" data-testid="home-hero">
      <div className="hero-media" aria-hidden="true">
        <img src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1920&q=85" alt="" />
        <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1920&q=85" alt="" />
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1920&q=85" alt="" />
        <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1920&q=85" alt="" />
        <div className="hero-media-shade" />
      </div>
      <div className="hero-content"><div className="eyebrow" data-testid="hero-eyebrow">Physical AI · Autonomous Systems · R&D</div><h1 data-testid="hero-title">Building the <span>physical AI future</span> that works in the real world.</h1><p data-testid="hero-description">Intelligent physical systems that perceive, decide and act — continuously.</p><div className="hero-actions"><Link to="/solutions" className="button-primary" data-testid="hero-explore-solutions">Explore solutions <ArrowRight size={17} /></Link><TalkToOjasButton className="button-outline" testId="hero-talk-to-ojas">Talk to OJAS <ArrowUpRight size={17} /></TalkToOjasButton></div></div>
      <div className="hero-index" data-testid="hero-index"><span>OJAS / CONTINUOUS INNOVATION</span></div>
    </section>

    <section className="home-section platforms-section" data-testid="platforms-section"><SectionHeading eyebrow="Our platforms" title="The intelligence layer for complex operations." description="Modular systems that connect the physical world to better decisions." /><div className="platform-grid">{platforms.map(({ name, short, path, icon: Icon, description }, index) => <Link to={path} className={`platform-card ${index === 0 ? "platform-card-featured" : ""}`} key={path} data-testid={`homepage-platform-card-${short.toLowerCase()}`}><div className="card-top"><span className="card-number">0{index + 1}</span><Icon size={23} /></div><h3>{name}</h3><p>{description}</p><span className="card-link">Explore platform <ArrowRight size={15} /></span></Link>)}</div><Link to="/platforms" className="section-link" data-testid="homepage-all-platforms-link">Explore all platforms <ArrowRight size={16} /></Link></section>

    <section className="home-section approach-section" data-testid="approach-section"><SectionHeading eyebrow="Our approach to real-world intelligence" title="Sense. Think. Act. Evolve." /><div className="approach-grid">{[[Radio, "SENSE", "Perceive the physical world with precision."], [BrainCircuit, "THINK", "Process, understand and make intelligent decisions."], [Zap, "ACT", "Execute in the real world with reliability."], [Sparkles, "EVOLVE", "Continuously learn, adapt and improve."]].map(([Icon, label, description], index) => <div className="approach-step" key={label} data-testid={`approach-step-${label.toLowerCase()}`}><div className="approach-icon"><Icon size={24} /></div><span className="card-number">0{index + 1}</span><h3>{label}</h3><p>{description}</p>{index < 3 && <ArrowRight className="approach-arrow" size={20} />}</div>)}</div></section>

    <section className="home-section split-section" data-testid="solutions-section"><div><SectionHeading eyebrow="Our solutions" title="Built for the moments that matter." description="From safer workplaces to smarter factories, OJAS turns operational complexity into measurable progress." /><Link to="/solutions" className="button-primary" data-testid="homepage-solutions-link">Explore solutions <ArrowRight size={17} /></Link></div><div className="solution-grid">{solutions.map(([name, path, Icon], index) => <Link to={path} className="solution-item" key={path} data-testid={`homepage-solution-card-${index}`}><span className="solution-icon"><Icon size={18} /></span><span>{name}</span><ArrowUpRight size={16} /></Link>)}</div></section>

    <section className="home-section rd-band" data-testid="rd-section"><div className="rd-band-copy"><div className="eyebrow">R&D / Innovation</div><h2>Frontier research,<br /><span>real-world impact.</span></h2><p>We explore the edge of physical AI, robotics and autonomous systems — then bring the useful parts to life.</p><Link to="/rd-innovation" className="button-outline" data-testid="homepage-rd-link">Explore R&D <ArrowUpRight size={17} /></Link></div><div className="rd-band-aside"><div className="rd-band-visual" aria-hidden="true"><span className="rd-orbit rd-orbit-one" /><span className="rd-orbit rd-orbit-two" /><span className="rd-orbit rd-orbit-three" /><span className="rd-signal rd-signal-one" /><span className="rd-signal rd-signal-two" /><span className="rd-core" /><span className="rd-visual-label">OJAS LABS<br />01 / 04</span></div></div></section>

    <section className="home-section trust-section" data-testid="why-ojas-section"><SectionHeading eyebrow="Why OJAS" title="Designed to move from possibility to deployment." /><div className="trust-grid">{[[BrainCircuit, "Deep tech expertise", "World-class research in physical AI, robotics and autonomy."], [Radio, "Real-world impact", "Solving critical challenges across industrial environments."], [Network, "End-to-end systems", "From platform to deployment, we build, integrate and scale."], [Gauge, "Future ready", "Built for adaptability, reliability and continuous innovation."]].map(([Icon, title, description], index) => <div className="trust-item" key={title} data-testid={`trust-item-${index}`}><Icon size={28} /><h3>{title}</h3><p>{description}</p></div>)}</div></section>

    <section className="home-section faq-cta-section" data-testid="faq-section"><div className="faq-list"><SectionHeading eyebrow="Frequently asked" title="Start with a question." />{faqs.map(([question, answer], index) => <div className={`faq-item ${openFaq === index ? "open" : ""}`} key={question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} data-testid={`faq-toggle-${index}`} aria-expanded={openFaq === index}><span>{question}</span><span>{openFaq === index ? "−" : "+"}</span></button><div className="faq-answer-wrap" aria-hidden={openFaq !== index}><p data-testid={`faq-answer-${index}`}>{answer}</p></div></div>)}</div><div className="contact-cta" data-testid="homepage-contact-cta"><div className="eyebrow">Ready to transform your operations?</div><h2>Let’s build the<br /><span>future together.</span></h2><p>Bring us your hardest real-world challenge.</p><TalkToOjasButton className="button-primary" testId="homepage-final-contact-link">Talk to OJAS <ArrowRight size={17} /></TalkToOjasButton></div></section>
  </div>;
}
