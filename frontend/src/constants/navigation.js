// Data-driven navigation taxonomy for OJAS.
// Groups are UI-only inside the mega-dropdown accordion.
// Leaves live at `/industries/{slug}` and `/technologies/{slug}`
// and are rendered dynamically via the reusable page template.

export const INDUSTRIES_NAV = {
  overview: { label: "Products", path: "/industries" },
  section: "Industries",
  groups: [
    {
      label: "Discrete Manufacturing",
      slug: "discrete-manufacturing",
      items: [
        { label: "Automotive", slug: "automotive" },
        { label: "Aerospace & Defense", slug: "aerospace-defense" },
        { label: "Industrial Equipment / Heavy Machinery", slug: "industrial-equipment-heavy-machinery" },
        { label: "Electronics & Semiconductors", slug: "electronics-semiconductors" },
        { label: "Consumer Durables / Appliances", slug: "consumer-durables-appliances" },
        { label: "Medical Devices", slug: "medical-devices" },
        { label: "Fabricated Metal / Components", slug: "fabricated-metal-components" },
        { label: "Shipbuilding & Rail", slug: "shipbuilding-rail" },
        { label: "Clean Energy Hardware", slug: "clean-energy-hardware" },
      ],
    },
    {
      label: "Process Manufacturing",
      slug: "process-manufacturing",
      items: [
        { label: "Pharmaceuticals & Nutraceuticals", slug: "pharmaceuticals-nutraceuticals" },
        { label: "Chemicals", slug: "chemicals" },
        { label: "Oil & Gas / Refining", slug: "oil-gas-refining" },
        { label: "Consumer Packaged Goods", slug: "consumer-packaged-goods" },
        { label: "Pulp & Paper", slug: "pulp-paper" },
        { label: "Textiles – Fiber & Dyeing", slug: "textiles-fiber-dyeing" },
        { label: "Plastics & Polymers", slug: "plastics-polymers" },
        { label: "Metals – Primary", slug: "metals-primary" },
        { label: "Cement & Building Materials", slug: "cement-building-materials" },
        { label: "Energy & Utilities", slug: "energy-utilities" },
        { label: "Agriculture Inputs", slug: "agriculture-inputs" },
      ],
    },
    {
      label: "Smart Cities",
      slug: "smart-cities",
      items: [
        { label: "Smart Governance & Citizen Services", slug: "smart-governance-citizen-services" },
        { label: "Smart Energy & Utilities", slug: "smart-energy-utilities" },
        { label: "Smart Water Management", slug: "smart-water-management" },
        { label: "Smart Waste Management", slug: "smart-waste-management" },
        { label: "Smart Mobility & Transport", slug: "smart-mobility-transport" },
        { label: "Smart Public Safety", slug: "smart-public-safety" },
        { label: "Smart Healthcare", slug: "smart-healthcare" },
        { label: "Smart Education", slug: "smart-education" },
        { label: "Smart Infrastructure & Buildings", slug: "smart-infrastructure-buildings" },
        { label: "Retail & Tourism", slug: "retail-tourism" },
      ],
    },
    {
      label: "Technology & License Solutions",
      slug: "technology-license-solutions",
      items: [
        { label: "NVIDIA Jetson", slug: "nvidia-jetson" },
        { label: "Kepware", slug: "kepware" },
        { label: "Litmus", slug: "litmus" },
        { label: "Industrial Edge Platforms", slug: "industrial-edge-platforms" },
        { label: "IoT Platforms", slug: "iot-platforms" },
        { label: "Automation Software", slug: "automation-software" },
      ],
    },
  ],
};

export const TECHNOLOGIES_NAV = {
  overview: { label: "Overview", path: "/technologies" },
  section: "Technologies",
  groups: [
    {
      label: "Embodied (Physical AI) & Robotics",
      slug: "embodied-physical-ai-robotics",
      items: [
        { label: "Embodied AI (Physical AI)", slug: "embodied-ai-physical-ai" },
        { label: "Robotics AI", slug: "robotics-ai" },
        { label: "Autonomous Systems", slug: "autonomous-systems" },
        { label: "Intelligent Machines", slug: "intelligent-machines" },
        { label: "Collaborative Robotics", slug: "collaborative-robotics" },
      ],
    },
    {
      label: "On-device AI (Edge AI)",
      slug: "on-device-ai-edge-ai",
      items: [
        { label: "Edge Computing", slug: "edge-computing" },
        { label: "Edge Intelligence", slug: "edge-intelligence" },
        { label: "Real-Time AI", slug: "real-time-ai" },
        { label: "Computer Vision", slug: "computer-vision" },
        { label: "Edge Analytics", slug: "edge-analytics" },
      ],
    },
    {
      label: "Industrial Automation",
      slug: "industrial-automation",
      items: [
        { label: "MES", slug: "mes" },
        { label: "SCADA", slug: "scada" },
        { label: "PLC", slug: "plc" },
        { label: "Sensors & Instrumentation", slug: "sensors-instrumentation" },
        { label: "DCS", slug: "dcs" },
        { label: "HMI", slug: "hmi" },
        { label: "Industrial Networking", slug: "industrial-networking" },
        { label: "Robotics & Motion Control", slug: "robotics-motion-control" },
      ],
    },
    {
      label: "AI-Powered Shopfloor",
      slug: "ai-powered-shopfloor",
      items: [
        { label: "Vision Analytics", slug: "vision-analytics" },
        { label: "Data Analytics", slug: "data-analytics" },
        { label: "Text Analytics", slug: "text-analytics" },
        { label: "Predictive Analytics", slug: "predictive-analytics" },
        { label: "Anomaly Detection", slug: "anomaly-detection" },
        { label: "Digital Twins", slug: "digital-twins" },
        { label: "Generative AI", slug: "generative-ai" },
      ],
    },
    {
      label: "Semiconductor Engineering",
      slug: "semiconductor-engineering",
      items: [
        { label: "Semiconductor Design", slug: "semiconductor-design" },
        { label: "Test Engineering", slug: "test-engineering" },
        { label: "Device Characterization", slug: "device-characterization" },
        { label: "Validation & Verification", slug: "validation-verification" },
        { label: "Yield Analytics", slug: "yield-analytics" },
        { label: "AI for Semiconductor Engineering", slug: "ai-semiconductor-engineering" },
      ],
    },
  ],
};

// Helper: flatten a taxonomy into { slug -> item } for O(1) lookup by dynamic routes.
export const flattenItems = (nav) =>
  nav.groups.reduce((acc, group) => {
    group.items.forEach((item) => {
      acc[item.slug] = { ...item, group: group.label };
    });
    return acc;
  }, {});

export const INDUSTRIES_ITEMS = flattenItems(INDUSTRIES_NAV);
export const TECHNOLOGIES_ITEMS = flattenItems(TECHNOLOGIES_NAV);
