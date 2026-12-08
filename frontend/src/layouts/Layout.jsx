import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Img from "@/components/Img";
import banner from "@/assets/ojas-banner.webp";

const REVEAL_SELECTORS = [
  ".hero-content .eyebrow",
  ".hero-content h1",
  ".hero-content p",
  ".hero-actions",
  ".section-heading",
  ".section-heading > *",
  "section > .eyebrow",
  "section h1",
  "section h2",
  "section > p",
  ".platform-card",
  ".platform-image-card",
  ".solution-image-card",
  ".solution-item",
  ".rd-area-card",
  ".capability-card",
  ".use-case-card",
  ".leader-card",
  ".philosophy-step",
  ".rd-approach-step",
  ".approach-step",
  ".trust-item",
  ".industries-list li",
  ".contact-channels li",
  ".contact-form",
  ".contact-info",
  ".connect-overview-media",
  ".connect-overview-content",
  ".about-who-media",
  ".about-who-content",
  ".about-vision-inner",
  ".platforms-featured",
  ".platforms-cta-inner",
  ".connect-cta-inner",
  ".solutions-cta-inner",
  ".rd-cta-inner",
  ".about-cta-inner",
  ".contact-final-inner",
  ".contact-cta",
  ".rd-band > *",
  ".faq-list",
  ".subsection-hero-content > *",
  ".focus-area-card",
  ".cap-flow",
  ".subsection-cap-media",
  ".application-card",
  ".subsection-cta-inner",
  ".tech-hero-content > *",
  ".tech-overview-copy",
  ".tech-pipeline",
  ".tech-example-card",
  ".tech-provides-head",
  ".tech-step",
  ".tech-cta-inner",
  ".case-studies-section .section-heading",
  ".case-study-card",
  ".case-detail-hero-content > *",
  ".case-detail-block",
  ".case-detail-panel",
  ".case-detail-impact-item",
  ".case-detail-tech-panel",
];

export default function Layout() {
  const location = useLocation();

  // Reset scroll to the top on every route change (ignore in-page hash links).
  useEffect(() => {
    if (typeof window === "undefined" || location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    // Collect all matching nodes, deduped
    const nodes = Array.from(
      new Set(document.querySelectorAll(REVEAL_SELECTORS.join(",")))
    );

    // Pass 1: mark as reveal targets
    nodes.forEach((el) => {
      el.classList.add("reveal");
      el.classList.remove("is-visible");
    });

    // Pass 2: apply a natural sibling stagger (max ~4 steps)
    const perParentIndex = new WeakMap();
    nodes.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const idx = perParentIndex.get(parent) ?? 0;
      const stagger = Math.min(4, idx);
      el.style.setProperty("--reveal-delay", `${stagger * 70}ms`);
      perParentIndex.set(parent, idx + 1);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
    );

    // Observe on the next frame so styles are applied before intersecting
    const raf = requestAnimationFrame(() => {
      nodes.forEach((n) => io.observe(n));
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-main" data-testid="page-main" key={location.pathname}>
        <Outlet />
      </main>
      <div className="closing-banner" data-testid="closing-banner">
        <Img src={banner} alt="OJAS humanoid robot leading an AI-powered smart factory" loading="lazy" />
      </div>
      <Footer />
    </div>
  );
}
