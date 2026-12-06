import Img from "@/components/Img";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { TalkToOjasButton } from "@/components/ContactDialog";
import logo from "@/assets/ojas-logo-header.webp";
import { INDUSTRIES_NAV, TECHNOLOGIES_NAV } from "@/constants/navigation";

// NOTE: Platforms / Solutions / R&D routes still exist in App.jsx and are
// intentionally hidden from the navbar for now. Do not remove — restoring
// them is a nav-only change.
const NAV_TAXONOMIES = [
  { key: "industries", label: "Industries", data: INDUSTRIES_NAV },
  { key: "technologies", label: "Technologies", data: TECHNOLOGIES_NAV },
];

export default function Navbar() {
  const location = useLocation();
  const [openTop, setOpenTop] = useState(null);
  const [openGroup, setOpenGroup] = useState({}); // { industries: 'slug', technologies: 'slug', m_industries: 'slug', ... }
  const [mobile, setMobile] = useState(false);

  // Reset everything on route change.
  useEffect(() => {
    setOpenTop(null);
    setOpenGroup({});
    setMobile(false);
  }, [location.pathname]);

  const isActivePath = (path) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  const toggleGroup = (stateKey, groupSlug) =>
    setOpenGroup((prev) => ({
      ...prev,
      [stateKey]: prev[stateKey] === groupSlug ? null : groupSlug,
    }));

  return (
    <header className="site-header" data-testid="navbar-header">
      <div className="nav-inner">
        <Link to="/" className="brand" data-testid="navbar-logo-link" aria-label="OJAS home">
          <Img
            src={logo}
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
                to={`${data.overview.path}/${data.groups[0].slug}`}
                className={isActivePath(data.overview.path) ? "active nav-group-link" : "nav-group-link"}
                data-testid={`nav-link-${key}`}
              >
                {label}
                <ChevronDown size={14} />
              </Link>
              {openTop === key && (
                <div className="mega-dropdown" data-testid={`dropdown-${key}`}>
                  <div className="mega-groups">
                    {data.groups.map((group) => {
                      const isOpen = openGroup[key] === group.slug;
                      const groupPath = `${data.overview.path}/${group.slug}`;
                      return (
                        <div
                          className={`mega-group ${isOpen ? "open" : ""}`}
                          key={group.slug}
                          data-testid={`mega-group-${group.slug}`}
                        >
                          <div className="mega-group-row">
                            <Link
                              to={groupPath}
                              className="mega-group-link"
                              data-testid={`mega-group-link-${group.slug}`}
                            >
                              {group.label}
                            </Link>
                            <button
                              type="button"
                              className="mega-group-toggle"
                              onClick={() => toggleGroup(key, group.slug)}
                              aria-expanded={isOpen}
                              aria-label={`Toggle ${group.label} sub-items`}
                              data-testid={`mega-group-toggle-${group.slug}`}
                            >
                              <ChevronDown size={14} />
                            </button>
                          </div>
                          <div className="mega-group-panel" aria-hidden={!isOpen}>
                            <ul>
                              {group.items.map((item) => (
                                <li key={item.slug}>
                                  <Link
                                    to={`${groupPath}/${item.slug}`}
                                    data-testid={`dropdown-item-${item.slug}`}
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                              {group.partners?.map((partner) => (
                                <li key={partner.path}>
                                  <Link
                                    to={partner.path}
                                    data-testid={`dropdown-partner-${partner.path.split("/").pop()}`}
                                  >
                                    {partner.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                    {data.extraLinks?.map((link) => (
                      <div className="mega-group" key={link.path}>
                        <div className="mega-group-row">
                          <Link
                            to={link.path}
                            className="mega-group-link"
                            data-testid={`dropdown-extra-${link.label.toLowerCase()}`}
                          >
                            {link.label}
                          </Link>
                        </div>
                      </div>
                    ))}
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
        {/* <TalkToOjasButton className="nav-cta" testId="navbar-cta-button">Talk to OJAS <ArrowUpRight size={16} /></TalkToOjasButton> */}
        <button className="menu-button" onClick={() => setMobile(!mobile)} data-testid="mobile-menu-toggle" aria-label="Toggle navigation">{mobile ? <X /> : <Menu />}</button>
      </div>

      {mobile && (
        <nav className="mobile-nav" data-testid="mobile-menu-drawer">
          <Link to="/" data-testid="mobile-nav-home">Home</Link>
          {NAV_TAXONOMIES.map(({ key, label, data }) => (
            <div className="mobile-taxonomy" key={key}>
              <Link
                to={`${data.overview.path}/${data.groups[0].slug}`}
                className="mobile-taxonomy-title"
                data-testid={`mobile-nav-${key}`}
              >
                {label}
              </Link>
              <div className="mobile-groups">
                {data.groups.map((group) => {
                  const stateKey = `m_${key}`;
                  const isOpen = openGroup[stateKey] === group.slug;
                  const groupPath = `${data.overview.path}/${group.slug}`;
                  return (
                    <div className={`mobile-group ${isOpen ? "open" : ""}`} key={group.slug}>
                      <div className="mobile-group-row">
                        <Link
                          to={groupPath}
                          className="mobile-group-link"
                          data-testid={`mobile-group-link-${group.slug}`}
                        >
                          {group.label}
                        </Link>
                        <button
                          type="button"
                          className="mobile-group-toggle"
                          onClick={() => toggleGroup(stateKey, group.slug)}
                          aria-expanded={isOpen}
                          aria-label={`Toggle ${group.label} sub-items`}
                          data-testid={`mobile-group-toggle-${group.slug}`}
                        >
                          <ChevronDown size={14} />
                        </button>
                      </div>
                      <div className="mobile-group-panel" aria-hidden={!isOpen}>
                        <div className="mobile-group-panel-inner">
                          {group.items.map((item) => (
                            <Link
                              key={item.slug}
                              to={`${groupPath}/${item.slug}`}
                              data-testid={`mobile-item-${item.slug}`}
                            >
                              {item.label}
                            </Link>
                          ))}
                          {group.partners?.map((partner) => (
                            <Link
                              key={partner.path}
                              to={partner.path}
                              data-testid={`mobile-partner-${partner.path.split("/").pop()}`}
                            >
                              {partner.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
                {data.extraLinks?.map((link) => (
                  <div className="mobile-group" key={link.path}>
                    <div className="mobile-group-row">
                      <Link
                        to={link.path}
                        className="mobile-group-link"
                        data-testid={`mobile-extra-${link.label.toLowerCase()}`}
                      >
                        {link.label}
                      </Link>
                    </div>
                  </div>
                ))}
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
