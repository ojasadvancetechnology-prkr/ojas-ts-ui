import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { INDUSTRIES_NAV, TECHNOLOGIES_NAV } from "@/constants/navigation";

// NOTE: Platforms / Solutions / R&D routes still exist (see App.jsx) and are
// intentionally hidden from the navbar for now, per current sitemap. Do not
// remove — restoring them is a nav-only change.
const NAV_TAXONOMIES = [
  { key: "industries", label: "Industries", data: INDUSTRIES_NAV },
  { key: "technologies", label: "Technologies", data: TECHNOLOGIES_NAV },
];

export default function Navbar() {
  const location = useLocation();
  const [openTop, setOpenTop] = useState(null);
  const [openGroup, setOpenGroup] = useState({}); // { industries: 'discrete-manufacturing', technologies: '...' }
  const [mobile, setMobile] = useState(false);

  // Reset all open menus whenever the route changes.
  useEffect(() => {
    setOpenTop(null);
    setOpenGroup({});
    setMobile(false);
  }, [location.pathname]);

  const isActivePath = (path) => location.pathname === path || location.pathname.startsWith(`${path}/`);

  const toggleGroup = (taxonomyKey, groupSlug) =>
    setOpenGroup((prev) => ({
      ...prev,
      [taxonomyKey]: prev[taxonomyKey] === groupSlug ? null : groupSlug,
    }));

  return (
    <header className="site-header" data-testid="navbar-header">
      <div className="nav-inner">
        <Link to="/" className="brand" data-testid="navbar-logo-link" aria-label="OJAS home">
          <img
            src="https://customer-assets-jt897jd0.emergentagent.net/job_b8c4f29f-cf50-451b-b678-47eb9106b461/artifacts/jprqp5jv_logo.jpeg"
            alt="OJAS — Continuous Innovation"
            data-testid="ojas-logo"
          />
        </Link>

        <nav className="desktop-nav" data-testid="desktop-navigation">
          <Link
            to="/"
            className={location.pathname === "/" ? "active" : ""}
            data-testid="nav-link-home"
          >
            Home
          </Link>

          {NAV_TAXONOMIES.map(({ key, label, data }) => (
            <div
              className="nav-group"
              key={key}
              onMouseEnter={() => setOpenTop(key)}
              onMouseLeave={() => {
                setOpenTop(null);
                setOpenGroup((prev) => ({ ...prev, [key]: null }));
              }}
            >
              <Link
                to={data.overview.path}
                className={isActivePath(data.overview.path) ? "active nav-group-link" : "nav-group-link"}
                data-testid={`nav-link-${key}`}
              >
                {label}
                <ChevronDown size={14} />
              </Link>
              {openTop === key && (
                <div className="mega-dropdown" data-testid={`dropdown-${key}`}>
                  <Link
                    to={data.overview.path}
                    className="dropdown-overview"
                    data-testid={`dropdown-${key}-overview`}
                  >
                    {data.overview.label} <ArrowUpRight size={14} />
                  </Link>
                  <div className="mega-groups">
                    {data.groups.map((group) => {
                      const isOpen = openGroup[key] === group.slug;
                      return (
                        <div
                          className={`mega-group ${isOpen ? "open" : ""}`}
                          key={group.slug}
                          data-testid={`mega-group-${group.slug}`}
                        >
                          <button
                            type="button"
                            className="mega-group-toggle"
                            onClick={() => toggleGroup(key, group.slug)}
                            aria-expanded={isOpen}
                            data-testid={`mega-group-toggle-${group.slug}`}
                          >
                            <span>{group.label}</span>
                            <ChevronDown size={14} />
                          </button>
                          <div className="mega-group-panel" aria-hidden={!isOpen}>
                            <ul>
                              {group.items.map((item) => (
                                <li key={item.slug}>
                                  <Link
                                    to={`${data.overview.path}/${item.slug}`}
                                    data-testid={`dropdown-item-${item.slug}`}
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}

          <Link
            to="/about"
            className={location.pathname === "/about" ? "active" : ""}
            data-testid="nav-link-about"
          >
            About
          </Link>
          <Link
            to="/contact"
            className={location.pathname === "/contact" ? "active" : ""}
            data-testid="nav-link-contact"
          >
            Contact
          </Link>
        </nav>

        <Link to="/contact" className="nav-cta" data-testid="navbar-cta-button">
          Talk to OJAS <ArrowUpRight size={16} />
        </Link>
        <button
          className="menu-button"
          onClick={() => setMobile(!mobile)}
          data-testid="mobile-menu-toggle"
          aria-label="Toggle navigation"
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>

      {mobile && (
        <nav className="mobile-nav" data-testid="mobile-menu-drawer">
          <Link to="/" data-testid="mobile-nav-home">Home</Link>
          {NAV_TAXONOMIES.map(({ key, label, data }) => (
            <div className="mobile-taxonomy" key={key}>
              <Link
                to={data.overview.path}
                className="mobile-taxonomy-title"
                data-testid={`mobile-nav-${key}`}
              >
                {label}
              </Link>
              <div className="mobile-groups">
                {data.groups.map((group) => {
                  const isOpen = openGroup[`m_${key}`] === group.slug;
                  return (
                    <div className={`mobile-group ${isOpen ? "open" : ""}`} key={group.slug}>
                      <button
                        type="button"
                        className="mobile-group-toggle"
                        onClick={() =>
                          setOpenGroup((prev) => ({
                            ...prev,
                            [`m_${key}`]: prev[`m_${key}`] === group.slug ? null : group.slug,
                          }))
                        }
                        aria-expanded={isOpen}
                        data-testid={`mobile-group-toggle-${group.slug}`}
                      >
                        <span>{group.label}</span>
                        <ChevronDown size={14} />
                      </button>
                      <div className="mobile-group-panel" aria-hidden={!isOpen}>
                        {group.items.map((item) => (
                          <Link
                            key={item.slug}
                            to={`${data.overview.path}/${item.slug}`}
                            data-testid={`mobile-item-${item.slug}`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          <Link to="/about" data-testid="mobile-nav-about">About</Link>
          <Link to="/contact" data-testid="mobile-nav-contact">Contact</Link>
        </nav>
      )}
    </header>
  );
}
