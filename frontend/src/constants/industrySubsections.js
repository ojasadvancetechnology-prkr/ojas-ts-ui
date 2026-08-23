// Centralized, route-driven content for the premium Industry Subsection detail
// pages. ONE reusable template (IndustrySubsectionPage) + this data = every
// Discrete Manufacturing industry page. Keyed by `${groupSlug}/${itemSlug}` so
// the dynamic route decides which dataset loads. Adding a new industry = adding
// a new entry here (no component or route changes required).
//
// Content is grounded in the approved positioning/description/focus-area source.
// Capabilities inputs/outputs and application copy are recombinations of the
// approved terms only — no invented customer claims, statistics or results.

// Automotive uses its original curated visuals; other industries reuse the
// site-wide verified Unsplash pool for a consistent look.
const AUTOMOTIVE_HERO = "https://images.unsplash.com/photo-1606206873764-fd15e242df52?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600";
const AUTOMOTIVE_FLOOR = "https://images.unsplash.com/photo-1611023624193-31924e0e7d3c?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400";
const heroU = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;
const cardU = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;

const IMG = {
  chip: "1591405351990-4726e331f141",
  circuit: "1518770660439-4636190af475",
  industrial: "1581092160607-ee22621dd758",
  warehouse: "1581092160562-40aa08e78837",
  logistics: "1553413077-190dd305871c",
  energy: "1509391366360-2e959784a276",
  data: "1551288049-bebda4e38f71",
};

const SECTION = "Industries · Discrete Manufacturing";

export const INDUSTRY_SUBSECTIONS = {
  // 01 — ELECTRONICS & SEMICONDUCTORS
  "discrete-manufacturing/electronics-semiconductors": {
    section: SECTION,
    hero: {
      index: "01",
      eyebrow: "Electronics & Semiconductors",
      title: "Electronics & Semiconductors",
      headline: "Precision manufacturing powered by intelligence.",
      description:
        "OJAS helps electronics and semiconductor manufacturers improve inspection, testing, production visibility and quality using AI, automation, computer vision and real-time analytics.",
      image: heroU(IMG.chip),
    },
    focusAreas: [
      { label: "AI Quality Inspection", icon: "ScanSearch" },
      { label: "Computer Vision", icon: "Eye" },
      { label: "Test Automation", icon: "FlaskConical" },
      { label: "Edge AI", icon: "Cpu" },
      { label: "Yield Analytics", icon: "LineChart" },
    ],
    capabilities: {
      eyebrow: "OJAS Capabilities",
      heading: "How OJAS applies its stack to electronics manufacturing.",
      description:
        "OJAS brings AI, automation, computer vision and real-time analytics together on the shopfloor — helping electronics and semiconductor manufacturers improve inspection, testing, production visibility and quality.",
      image: cardU(IMG.circuit),
      inputs: [
        { label: "AI", icon: "Cpu" },
        { label: "Automation", icon: "Cog" },
        { label: "Computer Vision", icon: "Eye" },
        { label: "Real-Time Analytics", icon: "BarChart3" },
      ],
      outputs: [
        { label: "Inspection", icon: "ScanSearch" },
        { label: "Testing", icon: "FlaskConical" },
        { label: "Production Visibility", icon: "LineChart" },
        { label: "Quality", icon: "ShieldCheck" },
      ],
    },
    applications: {
      eyebrow: "Application Areas",
      heading: "Where it works on the line.",
      description:
        "Practical electronics and semiconductor manufacturing applications, mapped directly to the OJAS focus areas.",
      items: [
        { icon: "ScanSearch", tag: "AI Quality Inspection", title: "Automated Defect Detection", description: "AI-driven inspection that identifies defects across boards, wafers and assemblies on the line." },
        { icon: "Eye", tag: "Computer Vision", title: "Precision Visual Inspection", description: "High-resolution computer vision for component placement, alignment and surface checks." },
        { icon: "FlaskConical", tag: "Test Automation", title: "Automated Testing", description: "Automated functional and electrical test workflows for consistent, repeatable coverage." },
        { icon: "Cpu", tag: "Edge AI", title: "On-Device Intelligence", description: "Edge AI that runs inference close to the equipment for low-latency decisions." },
        { icon: "LineChart", tag: "Yield Analytics", title: "Yield Visibility", description: "Analytics that surface yield trends and process signals across production." },
      ],
    },
    cta: {
      eyebrow: "Let’s build",
      title: "Build Smarter Electronics Operations.",
      description:
        "Tell us about the manufacturing challenge you’re working on — our team will help you shape the right AI, vision and automation approach for your line.",
    },
  },

  // 02 — AUTOMOTIVE  (kept identical to the original approved page)
  "discrete-manufacturing/automotive": {
    section: SECTION,
    hero: {
      index: "02",
      eyebrow: "Automotive",
      title: "Automotive",
      headline: "Smarter manufacturing for the connected automotive era.",
      description:
        "OJAS combines robotics, AI, computer vision and industrial automation to help automotive manufacturers improve production quality, process efficiency and equipment reliability.",
      image: AUTOMOTIVE_HERO,
    },
    focusAreas: [
      { label: "Robotics & Automation", icon: "Bot" },
      { label: "Vision Inspection", icon: "ScanSearch" },
      { label: "Predictive Maintenance", icon: "Wrench" },
      { label: "Production Analytics", icon: "BarChart3" },
      { label: "OEE", icon: "Gauge" },
    ],
    capabilities: {
      eyebrow: "OJAS Capabilities",
      heading: "How OJAS applies its stack to automotive manufacturing.",
      description:
        "OJAS brings robotics, AI, computer vision and industrial automation together on the shopfloor — translating them into measurable gains in production quality, process efficiency and equipment reliability.",
      image: AUTOMOTIVE_FLOOR,
      inputs: [
        { label: "Robotics", icon: "Bot" },
        { label: "AI", icon: "Cpu" },
        { label: "Computer Vision", icon: "Eye" },
        { label: "Industrial Automation", icon: "Cog" },
      ],
      outputs: [
        { label: "Production Quality", icon: "ShieldCheck" },
        { label: "Process Efficiency", icon: "TrendingUp" },
        { label: "Equipment Reliability", icon: "Activity" },
      ],
    },
    applications: {
      eyebrow: "Application Areas",
      heading: "Where it works on the line.",
      description:
        "Practical automotive manufacturing applications, mapped directly to the OJAS focus areas.",
      items: [
        { icon: "Bot", tag: "Robotics & Automation", title: "Automated Assembly Cells", description: "Robotic assembly, welding and material-handling cells that run with consistent precision across high-mix automotive lines." },
        { icon: "ScanSearch", tag: "Vision Inspection", title: "Visual Quality Checks", description: "Computer-vision inspection for surface, weld and assembly defects, applied directly on the production line." },
        { icon: "Wrench", tag: "Predictive Maintenance", title: "Equipment Health Monitoring", description: "Continuous monitoring of critical machines to surface anomalies before they turn into unplanned downtime." },
        { icon: "BarChart3", tag: "Production Analytics", title: "Line Performance Visibility", description: "Real-time analytics that turn shopfloor data into clear, shareable production insight for operations teams." },
        { icon: "Gauge", tag: "OEE", title: "OEE Tracking", description: "Availability, performance and quality tracked together for a single view of overall equipment effectiveness." },
      ],
    },
    cta: {
      eyebrow: "Let’s build",
      title: "Build Smarter Automotive Operations.",
      description:
        "Tell us about the manufacturing challenge you’re working on — our team will help you shape the right robotics, vision and automation approach for your line.",
    },
  },

  // 03 — AEROSPACE & DEFENSE
  "discrete-manufacturing/aerospace-defense": {
    section: SECTION,
    hero: {
      index: "03",
      eyebrow: "Aerospace & Defense",
      title: "Aerospace & Defense",
      headline: "Engineering intelligence for mission-critical manufacturing.",
      description:
        "Aerospace and defense manufacturing demands precision, traceability, quality and reliability. OJAS applies AI, automation and analytics to strengthen inspection, testing and production processes.",
      image: heroU(IMG.circuit),
    },
    focusAreas: [
      { label: "AI Inspection", icon: "ScanSearch" },
      { label: "Digital Traceability", icon: "Fingerprint" },
      { label: "Test Automation", icon: "FlaskConical" },
      { label: "Quality Analytics", icon: "ShieldCheck" },
      { label: "Predictive Maintenance", icon: "Wrench" },
    ],
    capabilities: {
      eyebrow: "OJAS Capabilities",
      heading: "How OJAS applies its stack to aerospace and defense manufacturing.",
      description:
        "OJAS applies AI, automation and analytics to strengthen inspection, testing and production processes for aerospace and defense manufacturing.",
      image: cardU(IMG.industrial),
      inputs: [
        { label: "AI", icon: "Cpu" },
        { label: "Automation", icon: "Cog" },
        { label: "Analytics", icon: "BarChart3" },
      ],
      outputs: [
        { label: "Inspection", icon: "ScanSearch" },
        { label: "Testing", icon: "FlaskConical" },
        { label: "Production Processes", icon: "Cog" },
      ],
    },
    applications: {
      eyebrow: "Application Areas",
      heading: "Where it works on the line.",
      description:
        "Practical aerospace and defense manufacturing applications, mapped directly to the OJAS focus areas.",
      items: [
        { icon: "ScanSearch", tag: "AI Inspection", title: "Precision AI Inspection", description: "AI inspection for safety-critical parts, surfaces and assemblies." },
        { icon: "Fingerprint", tag: "Digital Traceability", title: "End-to-End Traceability", description: "Digital traceability that records part history across the production process." },
        { icon: "FlaskConical", tag: "Test Automation", title: "Automated Testing", description: "Automated test workflows for consistent validation of critical components." },
        { icon: "ShieldCheck", tag: "Quality Analytics", title: "Quality Analytics", description: "Analytics that turn inspection and test data into clear quality signals." },
        { icon: "Wrench", tag: "Predictive Maintenance", title: "Equipment Health Monitoring", description: "Monitoring of critical machines to flag anomalies before downtime." },
      ],
    },
    cta: {
      eyebrow: "Let’s build",
      title: "Build Smarter Aerospace Operations.",
      description:
        "Tell us about the manufacturing challenge you’re working on — our team will help you shape the right AI, traceability and automation approach for your line.",
    },
  },

  // 04 — INDUSTRIAL EQUIPMENT / HEAVY MACHINERY
  "discrete-manufacturing/industrial-equipment": {
    section: SECTION,
    hero: {
      index: "04",
      eyebrow: "Industrial Equipment / Heavy Machinery",
      title: "Industrial Equipment",
      headline: "Intelligent manufacturing for complex and high-value equipment.",
      description:
        "OJAS helps manufacturers of heavy machinery and industrial equipment improve production efficiency, quality and asset reliability through connected machines, AI and advanced automation.",
      image: heroU(IMG.industrial),
    },
    focusAreas: [
      { label: "Machine Intelligence", icon: "BrainCircuit" },
      { label: "Robotics", icon: "Bot" },
      { label: "Predictive Maintenance", icon: "Wrench" },
      { label: "Vision Analytics", icon: "Eye" },
      { label: "Industrial IoT", icon: "Network" },
    ],
    capabilities: {
      eyebrow: "OJAS Capabilities",
      heading: "How OJAS applies its stack to heavy machinery manufacturing.",
      description:
        "OJAS connects machines with AI and advanced automation — helping heavy machinery and industrial equipment manufacturers improve production efficiency, quality and asset reliability.",
      image: cardU(IMG.warehouse),
      inputs: [
        { label: "Connected Machines", icon: "Network" },
        { label: "AI", icon: "Cpu" },
        { label: "Advanced Automation", icon: "Cog" },
      ],
      outputs: [
        { label: "Production Efficiency", icon: "TrendingUp" },
        { label: "Quality", icon: "ShieldCheck" },
        { label: "Asset Reliability", icon: "Activity" },
      ],
    },
    applications: {
      eyebrow: "Application Areas",
      heading: "Where it works on the line.",
      description:
        "Practical heavy machinery and industrial equipment applications, mapped directly to the OJAS focus areas.",
      items: [
        { icon: "BrainCircuit", tag: "Machine Intelligence", title: "Connected Machines", description: "Machine intelligence that turns equipment into self-aware, connected assets." },
        { icon: "Bot", tag: "Robotics", title: "Robotic Automation", description: "Robotics for heavy assembly, handling and repetitive high-load tasks." },
        { icon: "Wrench", tag: "Predictive Maintenance", title: "Asset Reliability", description: "Predictive maintenance that monitors critical assets to reduce unplanned downtime." },
        { icon: "Eye", tag: "Vision Analytics", title: "Vision Analytics", description: "Computer-vision analytics for inspection and process monitoring on large equipment." },
        { icon: "Network", tag: "Industrial IoT", title: "Industrial IoT", description: "Connected sensors and telemetry that bring machine data into one view." },
      ],
    },
    cta: {
      eyebrow: "Let’s build",
      title: "Build Smarter Heavy Machinery Operations.",
      description:
        "Tell us about the manufacturing challenge you’re working on — our team will help you shape the right machine-intelligence, robotics and IoT approach for your line.",
    },
  },

  // 05 — CONSUMER DURABLES / APPLIANCES
  "discrete-manufacturing/consumer-durables": {
    section: SECTION,
    hero: {
      index: "05",
      eyebrow: "Consumer Durables / Appliances",
      title: "Consumer Durables",
      headline: "Smarter production for high-volume, high-mix manufacturing.",
      description:
        "OJAS enables appliance and consumer durable manufacturers to improve quality consistency, automate inspection and optimize production operations.",
      image: heroU(IMG.warehouse),
    },
    focusAreas: [
      { label: "AI Quality Inspection", icon: "ScanSearch" },
      { label: "Assembly Automation", icon: "Cog" },
      { label: "Vision Analytics", icon: "Eye" },
      { label: "Production Intelligence", icon: "LineChart" },
      { label: "Predictive Maintenance", icon: "Wrench" },
    ],
    capabilities: {
      eyebrow: "OJAS Capabilities",
      heading: "How OJAS applies its stack to appliance manufacturing.",
      description:
        "OJAS combines AI, automation, computer vision and analytics — helping appliance and consumer durable manufacturers improve quality consistency, automate inspection and optimize production operations.",
      image: cardU(IMG.industrial),
      inputs: [
        { label: "AI", icon: "Cpu" },
        { label: "Automation", icon: "Cog" },
        { label: "Computer Vision", icon: "Eye" },
        { label: "Analytics", icon: "BarChart3" },
      ],
      outputs: [
        { label: "Quality Consistency", icon: "ShieldCheck" },
        { label: "Automated Inspection", icon: "ScanSearch" },
        { label: "Optimized Production", icon: "TrendingUp" },
      ],
    },
    applications: {
      eyebrow: "Application Areas",
      heading: "Where it works on the line.",
      description:
        "Practical appliance and consumer durable manufacturing applications, mapped directly to the OJAS focus areas.",
      items: [
        { icon: "ScanSearch", tag: "AI Quality Inspection", title: "Automated Quality Checks", description: "AI inspection that keeps quality consistent across high-volume, high-mix lines." },
        { icon: "Cog", tag: "Assembly Automation", title: "Assembly Automation", description: "Automated assembly cells for faster, more consistent production." },
        { icon: "Eye", tag: "Vision Analytics", title: "Vision Analytics", description: "Computer-vision analytics for defect detection and line monitoring." },
        { icon: "LineChart", tag: "Production Intelligence", title: "Production Intelligence", description: "Analytics that give operations teams clear visibility into production." },
        { icon: "Wrench", tag: "Predictive Maintenance", title: "Equipment Health Monitoring", description: "Monitoring of line equipment to surface issues before they cause stoppages." },
      ],
    },
    cta: {
      eyebrow: "Let’s build",
      title: "Build Smarter Appliance Manufacturing Operations.",
      description:
        "Tell us about the manufacturing challenge you’re working on — our team will help you shape the right inspection, automation and analytics approach for your line.",
    },
  },

  // 06 — MEDICAL DEVICES
  "discrete-manufacturing/medical-devices": {
    section: SECTION,
    hero: {
      index: "06",
      eyebrow: "Medical Devices",
      title: "Medical Devices",
      headline: "Precision manufacturing with quality at every step.",
      description:
        "Medical device manufacturing requires rigorous quality control, traceability and process consistency. OJAS helps manufacturers apply AI and automation to inspection, testing and production operations.",
      image: heroU(IMG.data),
    },
    focusAreas: [
      { label: "AI Inspection", icon: "ScanSearch" },
      { label: "Test Automation", icon: "FlaskConical" },
      { label: "Traceability", icon: "Fingerprint" },
      { label: "Quality Analytics", icon: "ShieldCheck" },
      { label: "Process Monitoring", icon: "Activity" },
    ],
    capabilities: {
      eyebrow: "OJAS Capabilities",
      heading: "How OJAS applies its stack to medical device manufacturing.",
      description:
        "OJAS helps medical device manufacturers apply AI and automation to inspection, testing and production operations — supporting rigorous quality control, traceability and process consistency.",
      image: cardU(IMG.chip),
      inputs: [
        { label: "AI", icon: "Cpu" },
        { label: "Automation", icon: "Cog" },
      ],
      outputs: [
        { label: "Inspection", icon: "ScanSearch" },
        { label: "Testing", icon: "FlaskConical" },
        { label: "Production Operations", icon: "Cog" },
      ],
    },
    applications: {
      eyebrow: "Application Areas",
      heading: "Where it works on the line.",
      description:
        "Practical medical device manufacturing applications, mapped directly to the OJAS focus areas.",
      items: [
        { icon: "ScanSearch", tag: "AI Inspection", title: "Precision Inspection", description: "AI inspection for defect detection across regulated device production." },
        { icon: "FlaskConical", tag: "Test Automation", title: "Automated Testing", description: "Automated test workflows for consistent, repeatable validation." },
        { icon: "Fingerprint", tag: "Traceability", title: "Full Traceability", description: "Digital traceability that records device history across the process." },
        { icon: "ShieldCheck", tag: "Quality Analytics", title: "Quality Analytics", description: "Analytics that turn quality data into clear, auditable signals." },
        { icon: "Activity", tag: "Process Monitoring", title: "Process Monitoring", description: "Continuous monitoring for process consistency on the line." },
      ],
    },
    cta: {
      eyebrow: "Let’s build",
      title: "Build Smarter Medical Device Operations.",
      description:
        "Tell us about the manufacturing challenge you’re working on — our team will help you shape the right inspection, testing and traceability approach for your line.",
    },
  },

  // 07 — FABRICATED METAL / COMPONENTS
  "discrete-manufacturing/fabricated-metal": {
    section: SECTION,
    hero: {
      index: "07",
      eyebrow: "Fabricated Metal / Components",
      title: "Fabricated Metal",
      headline: "High-precision fabrication powered by intelligent automation.",
      description:
        "OJAS helps component manufacturers improve fabrication quality, dimensional consistency and production efficiency using computer vision, robotics, sensors and real-time analytics.",
      image: heroU(IMG.logistics),
    },
    focusAreas: [
      { label: "Vision Inspection", icon: "ScanSearch" },
      { label: "Robotic Automation", icon: "Bot" },
      { label: "Process Monitoring", icon: "Activity" },
      { label: "Quality Analytics", icon: "ShieldCheck" },
      { label: "Predictive Maintenance", icon: "Wrench" },
    ],
    capabilities: {
      eyebrow: "OJAS Capabilities",
      heading: "How OJAS applies its stack to metal fabrication.",
      description:
        "OJAS combines computer vision, robotics, sensors and real-time analytics — helping component manufacturers improve fabrication quality, dimensional consistency and production efficiency.",
      image: cardU(IMG.industrial),
      inputs: [
        { label: "Computer Vision", icon: "Eye" },
        { label: "Robotics", icon: "Bot" },
        { label: "Sensors", icon: "Radio" },
        { label: "Real-Time Analytics", icon: "BarChart3" },
      ],
      outputs: [
        { label: "Fabrication Quality", icon: "ShieldCheck" },
        { label: "Dimensional Consistency", icon: "Gauge" },
        { label: "Production Efficiency", icon: "TrendingUp" },
      ],
    },
    applications: {
      eyebrow: "Application Areas",
      heading: "Where it works on the line.",
      description:
        "Practical fabricated metal and component manufacturing applications, mapped directly to the OJAS focus areas.",
      items: [
        { icon: "ScanSearch", tag: "Vision Inspection", title: "Dimensional Inspection", description: "Computer-vision inspection for dimensional and surface consistency." },
        { icon: "Bot", tag: "Robotic Automation", title: "Robotic Fabrication", description: "Robotics for cutting, welding, forming and handling tasks." },
        { icon: "Activity", tag: "Process Monitoring", title: "Process Monitoring", description: "Real-time monitoring of fabrication processes for stable output." },
        { icon: "ShieldCheck", tag: "Quality Analytics", title: "Quality Analytics", description: "Analytics that surface quality trends across components." },
        { icon: "Wrench", tag: "Predictive Maintenance", title: "Equipment Health Monitoring", description: "Monitoring of machines to reduce unplanned downtime." },
      ],
    },
    cta: {
      eyebrow: "Let’s build",
      title: "Build Smarter Fabrication Operations.",
      description:
        "Tell us about the manufacturing challenge you’re working on — our team will help you shape the right vision, robotics and sensing approach for your line.",
    },
  },

  // 08 — SHIPBUILDING & RAIL
  "discrete-manufacturing/shipbuilding-rail": {
    section: SECTION,
    hero: {
      index: "08",
      eyebrow: "Shipbuilding & Rail",
      title: "Shipbuilding & Rail",
      headline: "Intelligence for large-scale, complex manufacturing.",
      description:
        "Shipbuilding and rail manufacturing involve large assemblies, complex processes and demanding quality requirements. OJAS helps bring automation, digital monitoring and analytics into these environments.",
      image: heroU(IMG.industrial),
    },
    focusAreas: [
      { label: "Digital Inspection", icon: "ScanLine" },
      { label: "Robotics & Automation", icon: "Bot" },
      { label: "Asset Monitoring", icon: "Radar" },
      { label: "Traceability", icon: "Fingerprint" },
      { label: "Production Analytics", icon: "BarChart3" },
    ],
    capabilities: {
      eyebrow: "OJAS Capabilities",
      heading: "How OJAS applies its stack to shipbuilding and rail manufacturing.",
      description:
        "OJAS brings automation, digital monitoring and analytics into shipbuilding and rail — supporting large assemblies, complex processes and demanding quality requirements.",
      image: cardU(IMG.logistics),
      inputs: [
        { label: "Automation", icon: "Cog" },
        { label: "Digital Monitoring", icon: "Activity" },
        { label: "Analytics", icon: "BarChart3" },
      ],
      outputs: [
        { label: "Production Quality", icon: "ShieldCheck" },
        { label: "Process Visibility", icon: "LineChart" },
        { label: "Reliability", icon: "Activity" },
      ],
    },
    applications: {
      eyebrow: "Application Areas",
      heading: "Where it works on the line.",
      description:
        "Practical shipbuilding and rail manufacturing applications, mapped directly to the OJAS focus areas.",
      items: [
        { icon: "ScanLine", tag: "Digital Inspection", title: "Digital Inspection", description: "Digital inspection for large assemblies and complex structures." },
        { icon: "Bot", tag: "Robotics & Automation", title: "Robotics & Automation", description: "Automation for welding, handling and repetitive large-scale tasks." },
        { icon: "Radar", tag: "Asset Monitoring", title: "Asset Monitoring", description: "Monitoring of critical assets and equipment across the yard." },
        { icon: "Fingerprint", tag: "Traceability", title: "Digital Traceability", description: "Traceability that records history across long build cycles." },
        { icon: "BarChart3", tag: "Production Analytics", title: "Production Analytics", description: "Analytics that bring visibility to complex, multi-stage builds." },
      ],
    },
    cta: {
      eyebrow: "Let’s build",
      title: "Build Smarter Shipbuilding & Rail Operations.",
      description:
        "Tell us about the manufacturing challenge you’re working on — our team will help you shape the right automation, monitoring and analytics approach for your environment.",
    },
  },

  // 09 — CLEAN ENERGY HARDWARE
  "discrete-manufacturing/clean-energy-hardware": {
    section: SECTION,
    hero: {
      index: "09",
      eyebrow: "Clean Energy Hardware",
      title: "Clean Energy Hardware",
      headline: "Intelligent manufacturing for the next generation of energy systems.",
      description:
        "As demand for batteries, solar equipment, power electronics and other clean-energy hardware grows, OJAS helps manufacturers improve production quality, automation and operational efficiency.",
      image: heroU(IMG.energy),
    },
    focusAreas: [
      { label: "AI Quality Inspection", icon: "ScanSearch" },
      { label: "Manufacturing Automation", icon: "Cog" },
      { label: "Vision Analytics", icon: "Eye" },
      { label: "Edge AI", icon: "Cpu" },
      { label: "Production Intelligence", icon: "LineChart" },
    ],
    capabilities: {
      eyebrow: "OJAS Capabilities",
      heading: "How OJAS applies its stack to clean-energy hardware manufacturing.",
      description:
        "OJAS combines AI, automation, computer vision and edge intelligence — helping clean-energy hardware manufacturers improve production quality, automation and operational efficiency.",
      image: cardU(IMG.chip),
      inputs: [
        { label: "AI", icon: "Cpu" },
        { label: "Automation", icon: "Cog" },
        { label: "Computer Vision", icon: "Eye" },
        { label: "Edge AI", icon: "Cpu" },
      ],
      outputs: [
        { label: "Production Quality", icon: "ShieldCheck" },
        { label: "Automation", icon: "Cog" },
        { label: "Operational Efficiency", icon: "TrendingUp" },
      ],
    },
    applications: {
      eyebrow: "Application Areas",
      heading: "Where it works on the line.",
      description:
        "Practical clean-energy hardware manufacturing applications, mapped directly to the OJAS focus areas.",
      items: [
        { icon: "ScanSearch", tag: "AI Quality Inspection", title: "Automated Quality Checks", description: "AI inspection for defect detection across batteries, solar and power electronics." },
        { icon: "Cog", tag: "Manufacturing Automation", title: "Manufacturing Automation", description: "Automation that scales clean-energy hardware production." },
        { icon: "Eye", tag: "Vision Analytics", title: "Vision Analytics", description: "Computer-vision analytics for inspection and process monitoring." },
        { icon: "Cpu", tag: "Edge AI", title: "On-Device Intelligence", description: "Edge AI that runs inference close to production equipment." },
        { icon: "LineChart", tag: "Production Intelligence", title: "Production Intelligence", description: "Analytics that give clear visibility into production performance." },
      ],
    },
    cta: {
      eyebrow: "Let’s build",
      title: "Build Smarter Clean-Energy Manufacturing Operations.",
      description:
        "Tell us about the manufacturing challenge you’re working on — our team will help you shape the right inspection, automation and edge-AI approach for your line.",
    },
  },
};

export const getSubsection = (groupSlug, itemSlug) =>
  INDUSTRY_SUBSECTIONS[`${groupSlug}/${itemSlug}`] || null;
