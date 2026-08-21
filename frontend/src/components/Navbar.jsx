import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { TalkToOjasButton } from "@/components/ContactDialog";

const groups = [
  { label: "Platforms", path: "/platforms", items: ["connect", "vision", "insight", "predict", "twin", "edge", "fleet"] },
  { label: "Solutions", path: "/solutions", items: ["physical-ai", "smart-factory", "ai-quality-inspection", "predictive-operations", "worker-safety", "autonomous-material-movement", "energy-intelligence"] },
  { label: "R&D / Innovation", path: "/rd-innovation", items: ["physical-ai", "humanoid-training", "drone-analytics", "agv-amr", "autonomous-robotics", "emerging-technologies"] },
];

const titleize = (value) => value.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" ");

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => { setOpen(null); setMobile(false); }, [location.pathname]);

  return (
    <header className="site-header" data-testid="navbar-header">
      <div className="nav-inner">
        <Link to="/" className="brand" data-testid="navbar-logo-link" aria-label="OJAS home">
          <img src="https://customer-assets-jt897jd0.emergentagent.net/job_b8c4f29f-cf50-451b-b678-47eb9106b461/artifacts/jprqp5jv_logo.jpeg" alt="OJAS — Continuous Innovation" data-testid="ojas-logo" />
        </Link>
        <nav className="desktop-nav" data-testid="desktop-navigation">
          <Link to="/" className={location.pathname === "/" ? "active" : ""} data-testid="nav-link-home">Home</Link>
          {groups.map((group) => (
            <div className="nav-group" key={group.label} onMouseEnter={() => setOpen(group.label)} onMouseLeave={() => setOpen(null)}>
              <Link to={group.path} className={location.pathname.startsWith(group.path) ? "active nav-group-link" : "nav-group-link"} data-testid={`nav-link-${group.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
                {group.label}<ChevronDown size={14} />
              </Link>
              {open === group.label && <div className="dropdown" data-testid={`dropdown-${group.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
                <Link to={group.path} className="dropdown-overview" data-testid={`dropdown-${group.label}-overview`}>Overview <ArrowUpRight size={14} /></Link>
                {group.items.map((item) => <Link key={item} to={`${group.path}/${item}`} data-testid={`dropdown-item-${item}`}>{titleize(item)}</Link>)}
              </div>}
            </div>
          ))}
          <Link to="/about" className={location.pathname === "/about" ? "active" : ""} data-testid="nav-link-about">About</Link>
          <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""} data-testid="nav-link-contact">Contact</Link>
        </nav>
        <TalkToOjasButton className="nav-cta" testId="navbar-cta-button">Talk to OJAS <ArrowUpRight size={16} /></TalkToOjasButton>
        <button className="menu-button" onClick={() => setMobile(!mobile)} data-testid="mobile-menu-toggle" aria-label="Toggle navigation">{mobile ? <X /> : <Menu />}</button>
      </div>
      {mobile && <nav className="mobile-nav" data-testid="mobile-menu-drawer">
        <Link to="/" data-testid="mobile-nav-home">Home</Link>
        {groups.map((group) => <div className="mobile-group" key={group.label}><Link to={group.path} data-testid={`mobile-nav-${group.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{group.label}</Link><div>{group.items.map((item) => <Link key={item} to={`${group.path}/${item}`} data-testid={`mobile-item-${item}`}>{titleize(item)}</Link>)}</div></div>)}
        <Link to="/about" data-testid="mobile-nav-about">About</Link><Link to="/contact" data-testid="mobile-nav-contact">Contact</Link>
      </nav>}
    </header>
  );
}
