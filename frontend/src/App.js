import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "@/App.css";
import Layout from "@/layouts/Layout";
import Home from "@/pages/Home";
import PlaceholderPage from "@/pages/PlaceholderPage";
import PlatformsOverview from "@/pages/PlatformsOverview";
import PlatformConnect from "@/pages/PlatformConnect";
import Contact from "@/pages/Contact";
import About from "@/pages/About";
import SolutionsOverview from "@/pages/SolutionsOverview";
import RdInnovationOverview from "@/pages/RdInnovationOverview";
import { ContactDialogProvider } from "@/components/ContactDialog";
import InitialLoader from "@/components/InitialLoader";
import TaxonomyLeaf from "@/pages/TaxonomyLeaf";
import TaxonomyGroupOverview from "@/pages/TaxonomyGroupOverview";
import CaseStudyDetail from "@/pages/CaseStudyDetail";
import { INDUSTRIES_NAV, TECHNOLOGIES_NAV } from "@/constants/navigation";

// Preserved sub-routes for the older sitemap (Platforms / Solutions / R&D).
// They are hidden from the navbar but the URLs still resolve.
const platformRoutes = ["connect", "vision", "insight", "predict", "twin", "edge", "fleet"];
const solutionRoutes = [
  "physical-ai", "smart-factory", "ai-quality-inspection", "predictive-operations",
  "worker-safety", "autonomous-material-movement", "energy-intelligence",
];
const researchRoutes = [
  "physical-ai", "humanoid-training", "drone-analytics", "agv-amr", "autonomous-robotics", "emerging-technologies",
];

function App() {
  return (
    <BrowserRouter>
      <InitialLoader />
      <ContactDialogProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          {/* New sitemap: Industries + Technologies (data-driven, no per-item components).
              The bare /industries and /technologies overview pages are intentionally
              hidden — they redirect to their first group so the overview is never shown. */}
          <Route path="/industries" element={<Navigate to={`/industries/${INDUSTRIES_NAV.groups[0].slug}`} replace />} />
          <Route path="/industries/:groupSlug" element={<TaxonomyGroupOverview nav={INDUSTRIES_NAV} />} />
          <Route path="/industries/:groupSlug/:itemSlug" element={<TaxonomyLeaf nav={INDUSTRIES_NAV} />} />

          <Route path="/technologies" element={<Navigate to={`/technologies/${TECHNOLOGIES_NAV.groups[0].slug}`} replace />} />
          <Route path="/technologies/:groupSlug" element={<TaxonomyGroupOverview nav={TECHNOLOGIES_NAV} />} />
          <Route path="/technologies/:groupSlug/:itemSlug" element={<TaxonomyLeaf nav={TECHNOLOGIES_NAV} />} />

          {/* Reusable data-driven case-study detail template */}
          <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Preserved older routes (hidden from navbar) */}
          <Route path="/platforms" element={<PlatformsOverview />} />
          {platformRoutes.map((item) => (
            item === "connect"
              ? <Route key={item} path={`/platforms/${item}`} element={<PlatformConnect />} />
              : <Route key={item} path={`/platforms/${item}`} element={<PlaceholderPage section="Platforms" title={item} />} />
          ))}
          <Route path="/solutions" element={<SolutionsOverview />} />
          {solutionRoutes.map((item) => (
            <Route key={item} path={`/solutions/${item}`} element={<PlaceholderPage section="Solutions" title={item} />} />
          ))}
          <Route path="/rd-innovation" element={<RdInnovationOverview />} />
          {researchRoutes.map((item) => (
            <Route key={item} path={`/rd-innovation/${item}`} element={<PlaceholderPage section="R&D / Innovation" title={item} />} />
          ))}

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      </ContactDialogProvider>
    </BrowserRouter>
  );
}

export default App;
