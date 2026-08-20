import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "@/App.css";
import Layout from "@/layouts/Layout";
import Home from "@/pages/Home";
import PlaceholderPage from "@/pages/PlaceholderPage";
import PlatformsOverview from "@/pages/PlatformsOverview";
import PlatformConnect from "@/pages/PlatformConnect";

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
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/platforms" element={<PlatformsOverview />} />
          {platformRoutes.map((item) => (
            item === "connect"
              ? <Route key={item} path={`/platforms/${item}`} element={<PlatformConnect />} />
              : <Route key={item} path={`/platforms/${item}`} element={<PlaceholderPage section="Platforms" title={item} />} />
          ))}
          <Route path="/solutions" element={<PlaceholderPage section="Solutions" title="Intelligence that moves industry forward." />} />
          {solutionRoutes.map((item) => <Route key={item} path={`/solutions/${item}`} element={<PlaceholderPage section="Solutions" title={item} />} />)}
          <Route path="/rd-innovation" element={<PlaceholderPage section="R&D / Innovation" title="Research at the edge of possibility." />} />
          {researchRoutes.map((item) => <Route key={item} path={`/rd-innovation/${item}`} element={<PlaceholderPage section="R&D / Innovation" title={item} />} />)}
          <Route path="/about" element={<PlaceholderPage section="About" title="Engineering the next continuous system." />} />
          <Route path="/contact" element={<PlaceholderPage section="Contact" title="Start a conversation with OJAS." />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;