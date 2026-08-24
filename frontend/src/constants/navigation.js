// Data-driven navigation taxonomy for OJAS.
// Groups are UI-only inside the mega-dropdown accordion.
// Leaves live at `/industries/{group}/{slug}` and `/technologies/{group}/{slug}`
// and are rendered dynamically via the reusable page template.

// Curated pool of verified Unsplash images, keyed by theme.
const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;
const IMG = {
  automotive:  U("1567789884554-0b844b597180"),
  warehouse:   U("1581092160562-40aa08e78837"),
  logistics:   U("1553413077-190dd305871c"),
  industrial:  U("1581092160607-ee22621dd758"),
  energy:      U("1509391366360-2e959784a276"),
  humanoid:    U("1535378917042-10a22c95931a"),
  humanoidF:   U("1620712943543-bcc4688e7485"),
  data:        U("1551288049-bebda4e38f71"),
  chip:        U("1591405351990-4726e331f141"),
  circuit:     U("1518770660439-4636190af475"),
};

// Short helper to keep the data table readable.
const it = (label, slug, tag, description, img) => ({ label, slug, tag, description, image: IMG[img] });

export const INDUSTRIES_NAV = {
  overview: { label: "Products", path: "/industries" },
  section: "Industries",
  groups: [
    {
      label: "Discrete Manufacturing",
      slug: "Intelligence for Precision, Production and Performance",
      tagline: "Discrete manufacturing transforms raw materials, components and assemblies into finished products through distinct, repeatable production processes.OJAS combines AI, Embodied AI, On-device AI, Industrial Automation, Robotics and advanced analytics to improve production efficiency, product quality, equipment reliability and manufacturing intelligence.From electronics and semiconductors to automotive, aerospace, medical devices and heavy machinery, we help manufacturers build connected, intelligent and future-ready factories.",
      items: [
        it("Automotive", "automotive", "Connected Vehicles", "AI systems for connected vehicles, EV manufacturing and autonomous mobility programs.", "automotive"),
        it("Aerospace & Defense", "aerospace-defense", "Precision Systems", "Safety-critical AI, avionics and autonomy for aerospace and defense platforms.", "circuit"),
        it("Industrial Equipment / Heavy Machinery", "industrial-equipment", "Heavy Machinery", "Predictive intelligence for turbines, cranes, presses and heavy equipment fleets.", "warehouse"),
        it("Electronics & Semiconductors", "electronics-semiconductors", "Precision Electronics", "AI-powered inspection and yield analytics across electronics manufacturing lines.", "chip"),
        it("Consumer Durables / Appliances", "consumer-durables", "Appliance Lines", "High-volume assembly, quality and defect intelligence for consumer durables.", "industrial"),
        it("Medical Devices", "medical-devices", "Regulated Manufacturing", "Vision, traceability and validation systems for regulated medical device production.", "data"),
        it("Fabricated Metal / Components", "fabricated-metal", "Metal Forming", "Adaptive control and quality AI for stamping, welding and precision metalwork.", "logistics"),
        it("Shipbuilding & Rail", "shipbuilding-rail", "Large-Scale Assembly", "Autonomy, safety and inspection for shipyards and rail manufacturing sites.", "industrial"),
        it("Clean Energy Hardware", "clean-energy-hardware", "Renewables Manufacturing", "Manufacturing intelligence for solar, wind, battery and clean-tech hardware.", "energy"),
      ],
    },
    {
      label: "Process Manufacturing",
      slug: "Intelligence for Continuous and Complex Operations",
      tagline: "Process manufacturing transforms raw materials into products through continuous, batch, or highly controlled production processes where quality, safety, energy efficiency and operational reliability are critical.OJAS combines AI, Edge Intelligence, Industrial Automation, IoT and advanced analytics to optimize processes, improve asset performance, enhance quality and reduce operational inefficiencies.From chemicals and pharmaceuticals to energy, metals and consumer products, we help process industries build connected, intelligent and resilient operations.",
      items: [
        it("Pharmaceuticals & Nutraceuticals", "pharmaceuticals-nutraceuticals", "Regulated Batch", "Vision, traceability and process AI for pharma and nutraceutical production.", "data"),
        it("Chemicals", "chemicals", "Process Chemistry", "Real-time analytics and control intelligence for chemical process operations.", "industrial"),
        it("Oil & Gas / Refining", "oil-gas-refining", "Downstream Ops", "Predictive maintenance, safety and asset intelligence for refineries and gas plants.", "warehouse"),
        it("Consumer Packaged Goods", "consumer-packaged-goods", "High-Speed Lines", "Line efficiency, quality and packaging analytics for CPG manufacturers.", "automotive"),
        it("Pulp & Paper", "pulp-paper", "Continuous Process", "Yield, quality and reliability intelligence for continuous pulp and paper mills.", "industrial"),
        it("Textiles – Fiber & Dyeing", "textiles-fiber-dyeing", "Fiber & Color", "AI for fiber quality, dye consistency and finishing across textile operations.", "warehouse"),
        it("Plastics & Polymers", "plastics-polymers", "Extrusion & Molding", "Precision control and defect detection for extrusion, molding and polymer lines.", "industrial"),
        it("Metals – Primary", "metals-primary", "Primary Metals", "Real-time analytics for smelters, rolling mills and primary metals plants.", "logistics"),
        it("Cement & Building Materials", "cement-building-materials", "Building Materials", "Kiln, mill and quality intelligence for cement and building materials producers.", "industrial"),
        it("Energy & Utilities", "energy-utilities", "Grid & Assets", "Substations, solar arrays and battery assets on one telemetry plane.", "energy"),
        it("Agriculture Inputs", "agriculture-inputs", "AgriTech", "Precision AI for fertilizer, seed and agri-input production and quality.", "humanoidF"),
      ],
    },
    {
      label: "Smart Cities",
      slug: "Engineering Intelligent, Connected and Resilient Cities",
      tagline: "Cities are becoming increasingly connected, data-driven and dependent on intelligent infrastructure. OJAS brings together AI, Edge Computing, Computer Vision, IoT, Robotics and real-time analytics to help cities improve services, safety, sustainability and quality of life. From intelligent infrastructure and utilities to mobility, healthcare, education and public safety, OJAS enables cities to turn real-time data into actionable intelligence.",
      items: [
        it("Smart Governance & Citizen Services", "smart-governance-citizen-services", "Governance", "AI-powered citizen services, workflows and civic operations for cities.", "data"),
        it("Smart Energy & Utilities", "smart-energy-utilities", "Energy Grids", "Real-time grid, utility and consumption intelligence for city networks.", "energy"),
        it("Smart Water Management", "smart-water-management", "Water Systems", "Leak detection, quality analytics and asset intelligence for water networks.", "energy"),
        it("Smart Waste Management", "smart-waste-management", "Waste Ops", "Route, bin and processing analytics for smarter urban waste management.", "logistics"),
        it("Smart Mobility & Transport", "smart-mobility-transport", "Urban Mobility", "Traffic, transit and autonomous mobility intelligence for connected cities.", "automotive"),
        it("Smart Public Safety", "smart-public-safety", "Public Safety", "Vision and analytics for surveillance, emergency response and public safety.", "humanoid"),
        it("Smart Healthcare", "smart-healthcare", "Health Systems", "Connected healthcare, telemetry and clinical operations intelligence.", "data"),
        it("Smart Education", "smart-education", "EdTech", "AI, analytics and connected infrastructure for modern educational campuses.", "data"),
        it("Smart Infrastructure & Buildings", "smart-infrastructure-buildings", "Built Environment", "Building automation, energy and occupancy intelligence for smart infrastructure.", "industrial"),
        it("Retail & Tourism", "retail-tourism", "Retail & Hospitality", "Vision and analytics for smart retail, hospitality and tourism experiences.", "logistics"),
      ],
    },
    {
      label: "Technology & License Solutions",
      slug: "Technology Platforms. Engineering Expertise. One Intelligent Ecosystem.",
      tagline: "OJAS brings together leading technology platforms with deep engineering expertise to help organizations accelerate the adoption of AI, Edge Computing, Industrial IoT and Automation. From edge AI hardware and industrial connectivity to IoT and automation platforms, OJAS helps customers select, integrate, deploy and operationalize the right technologies for their business.",
      items: [
        it("NVIDIA Jetson", "nvidia-jetson", "Edge AI Hardware", "Deployment-grade solutions built on the NVIDIA Jetson edge AI platform.", "chip"),
        it("Kepware", "kepware", "Industrial Connectivity", "OPC-UA connectivity solutions powered by PTC Kepware for industrial data.", "data"),
        it("Litmus", "litmus", "Industrial DataOps", "Real-time industrial data platform integrations with Litmus Edge.", "circuit"),
        it("Industrial Edge Platforms", "industrial-edge-platforms", "Edge Platforms", "Certified deployments on Siemens, Advantech and other edge platforms.", "chip"),
        it("IoT Platforms", "iot-platforms", "IoT Stack", "Integrations with leading IoT platforms for scalable telemetry and control.", "circuit"),
        it("Automation Software", "automation-software", "SCADA & MES", "Partnerships with automation software vendors across SCADA and MES.", "data"),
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
      tagline: "Perception, decision and action for robots and autonomous machines in the real world.",
      items: [
        it("Embodied AI (Physical AI)", "embodied-ai", "Physical AI", "Foundational models that perceive, reason and act in physical environments.", "humanoid"),
        it("Robotics AI", "robotics-ai", "Robotics Stack", "AI for motion planning, manipulation and multi-robot coordination.", "humanoidF"),
        it("Autonomous Systems", "autonomous-systems", "Autonomy", "End-to-end autonomy stacks for mobile, aerial and industrial machines.", "logistics"),
        it("Intelligent Machines", "intelligent-machines", "Machine Intelligence", "AI that turns industrial machines into self-optimising, aware systems.", "industrial"),
        it("Collaborative Robotics", "collaborative-robotics", "Cobots", "Safe, adaptive cobots for shared human-robot workspaces.", "humanoid"),
      ],
    },
    {
      label: "On-device AI (Edge AI)",
      slug: "on-device-ai-edge-ai",
      tagline: "Bringing intelligence closer to sensors, machines and people.",
      items: [
        it("Edge Computing", "edge-computing", "Edge Infrastructure", "Deterministic compute at the edge for latency-sensitive workloads.", "chip"),
        it("Edge Intelligence", "edge-intelligence", "Edge AI", "AI models trained and deployed directly on edge devices.", "circuit"),
        it("Real-Time AI", "real-time-ai", "Real-Time Systems", "Sub-second AI pipelines for real-world control and inspection.", "data"),
        it("Computer Vision", "computer-vision", "Vision AI", "Production-grade vision systems for detection, inspection and analytics.", "data"),
        it("Edge Analytics", "edge-analytics", "Edge Analytics", "Analytics that run where the data is created — fast, private, resilient.", "chip"),
      ],
    },
    {
      label: "Industrial Automation",
      slug: "industrial-automation",
      tagline: "The proven backbone of modern factories — modernised with AI on top.",
      items: [
        it("MES", "mes", "Manufacturing Execution", "MES solutions that connect the shopfloor to enterprise operations.", "industrial"),
        it("SCADA", "scada", "Supervisory Control", "Modern SCADA for real-time visibility and control across sites.", "data"),
        it("PLC", "plc", "Control Logic", "PLC engineering and integration for reliable industrial control.", "circuit"),
        it("Sensors & Instrumentation", "sensors-instrumentation", "Sensing Layer", "Industrial sensors, transducers and instrumentation for reliable data.", "chip"),
        it("DCS", "dcs", "Distributed Control", "DCS engineering for process industries with continuous control needs.", "industrial"),
        it("HMI", "hmi", "Operator Interfaces", "Modern HMIs that make complex plants operable and intuitive.", "data"),
        it("Industrial Networking", "industrial-networking", "OT Networks", "Deterministic, secure industrial networking for the OT layer.", "circuit"),
        it("Robotics & Motion Control", "robotics-motion-control", "Motion Systems", "Robotics and motion control integrations across industrial cells.", "humanoidF"),
      ],
    },
    {
      label: "AI-Powered Shopfloor",
      slug: "ai-powered-shopfloor",
      tagline: "Every layer of shopfloor intelligence — vision, data, prediction and generative AI.",
      items: [
        it("Vision Analytics", "vision-analytics", "Live Vision", "Real-time vision analytics for defect, safety and process detection.", "data"),
        it("Data Analytics", "data-analytics", "Operational Data", "Turning shopfloor data streams into decisions teams can act on.", "data"),
        it("Text Analytics", "text-analytics", "Text Intelligence", "AI over reports, logs and operator notes to surface hidden insight.", "industrial"),
        it("Predictive Analytics", "predictive-analytics", "Prediction", "Predict failures, demand and shifts before they hit the plant.", "data"),
        it("Anomaly Detection", "anomaly-detection", "Anomalies", "Continuous anomaly detection across sensors, images and processes.", "circuit"),
        it("Digital Twins", "digital-twins", "Twin Simulation", "High-fidelity digital twins for planning, training and optimisation.", "circuit"),
        it("Generative AI", "generative-ai", "Generative Systems", "Generative AI for industrial workflows, engineering and operations.", "chip"),
      ],
    },
    {
      label: "Semiconductor Engineering",
      slug: "semiconductor-engineering",
      tagline: "AI-native engineering across the semiconductor design and manufacturing lifecycle.",
      items: [
        it("Semiconductor Design", "semiconductor-design", "IC Design", "AI-assisted design and verification for advanced semiconductor products.", "chip"),
        it("Test Engineering", "test-engineering", "Silicon Test", "Automated test engineering for silicon validation and characterization.", "circuit"),
        it("Device Characterization", "device-characterization", "Characterization", "Precise characterization of devices under real-world operating conditions.", "chip"),
        it("Validation & Verification", "validation-verification", "V&V", "AI accelerated validation and verification for complex silicon designs.", "circuit"),
        it("Yield Analytics", "yield-analytics", "Yield & Reliability", "Yield analytics and reliability intelligence across fabs and lines.", "data"),
        it("AI for Semiconductor Engineering", "ai-semiconductor-engineering", "AI-Native EDA", "AI-native tooling for the next generation of semiconductor engineering.", "chip"),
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
