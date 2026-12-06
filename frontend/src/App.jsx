import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "@/App.css";
import Layout from "@/layouts/Layout";
import Home from "@/pages/Home";
import Contact from "@/pages/Contact";
import About from "@/pages/About";
import { ContactDialogProvider } from "@/components/ContactDialog";
import InitialLoader from "@/components/InitialLoader";
import TaxonomyLeaf from "@/pages/TaxonomyLeaf";
import TaxonomyGroupOverview from "@/pages/TaxonomyGroupOverview";
import CaseStudyDetail from "@/pages/CaseStudyDetail";
import LaaSPage from "@/pages/LaaSPage";
import EcosystemOverview from "@/pages/EcosystemOverview";
import EcosystemDetail from "@/pages/EcosystemDetail";
import { LAAS_PATH } from "@/data/laas";
import { INDUSTRIES_NAV, TECHNOLOGIES_NAV } from "@/constants/navigation";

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
          {/* LaaS – Lab as a Service, nested under Electronics & Semiconductors */}
          <Route path={LAAS_PATH} element={<LaaSPage />} />
          <Route path="/industries/:groupSlug" element={<TaxonomyGroupOverview nav={INDUSTRIES_NAV} />} />
          <Route path="/industries/:groupSlug/:itemSlug" element={<TaxonomyLeaf nav={INDUSTRIES_NAV} />} />

          <Route path="/technologies" element={<Navigate to={`/technologies/${TECHNOLOGIES_NAV.groups[0].slug}`} replace />} />
          <Route path="/technologies/:groupSlug" element={<TaxonomyGroupOverview nav={TECHNOLOGIES_NAV} />} />
          <Route path="/technologies/:groupSlug/:itemSlug" element={<TaxonomyLeaf nav={TECHNOLOGIES_NAV} />} />

          {/* Reusable data-driven case-study detail template */}
          <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />

          {/* Technology Partners & Industrial Ecosystem */}
          <Route path="/ecosystem" element={<EcosystemOverview />} />
          <Route path="/ecosystem/:slug" element={<EcosystemDetail />} />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Legacy URLs: redirect to the live sections so no placeholder pages remain */}
          <Route path="/platforms/*" element={<Navigate to="/technologies" replace />} />
          <Route path="/solutions/*" element={<Navigate to="/technologies" replace />} />
          <Route path="/rd-innovation/*" element={<Navigate to="/technologies" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      </ContactDialogProvider>
    </BrowserRouter>
  );
}

export default App;
