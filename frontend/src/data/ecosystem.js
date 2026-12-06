import { IMAGES as I } from "@/data/imageLibrary";

// Technology Partners & Industrial Ecosystem.
// IMPORTANT: these companies are presented as part of the industrial technology
// ecosystem OJAS works with and around. No partnership, reseller or certification
// relationship is claimed. Add `relationship: "..."` to a company only once the
// relationship has been confirmed in writing.
//
// Logos: place the official logo files supplied by each company (brand/press kit)
// in /public/logos/<slug>.svg (or .png). Until a file exists the card shows the
// company name as a text wordmark. Do not redraw or recreate logos.

export const ECOSYSTEM_DISCLAIMER =
  "All company names, logos and trademarks belong to their respective owners. They are shown to describe the industrial technology ecosystem we work in and do not imply a partnership, endorsement or certification unless explicitly stated.";

export const ECOSYSTEM_CATEGORIES = [
  "All",
  "Automation & Control",
  "Industrial Software & IIoT",
  "Design, PLM & Digital Twin",
  "AI, Compute & Robotics",
  "Industrial Cybersecurity",
];

export const ECOSYSTEM = [
  {
    slug: "inductive-automation-ignition",
    name: "Inductive Automation (Ignition)",
    category: "Industrial Software & IIoT",
    domains: ["SCADA & HMI", "IIoT", "MES"],
    website: "https://inductiveautomation.com",
    tagline: "The Ignition industrial application platform for SCADA, IIoT, MES and connected operations.",
    overview:
      "Inductive Automation is the industrial software company behind Ignition, a server-based platform for collecting operational data, building industrial applications and deploying them across desktops, industrial displays and mobile devices.",
    technologies:
      "Ignition connects plant-floor equipment, PLCs and SQL databases through open technologies including OPC UA, MQTT, SQL and Python. Its modular, server-client architecture supports cross-platform deployment, while the integrated Ignition Designer is used to build HMI, SCADA, MES and IIoT applications.",
    products: ["Ignition platform", "Ignition Perspective", "Ignition Vision", "SQL Bridge", "Ignition Edge", "Ignition Cloud Edition"],
    applications: ["Plant supervision and SCADA", "Industrial IoT and MQTT data flows", "Manufacturing operations and MES", "Database and PLC integration", "Mobile-responsive industrial dashboards"],
    images: [I.techCard, I.hmiSub],
  },
  {
    slug: "siemens",
    name: "Siemens",
    category: "Automation & Control",
    domains: ["Industrial Automation", "Digital Industries", "Industrial Edge"],
    website: "https://www.siemens.com",
    tagline: "Automation, drives, industrial software and digitalization across factories and process plants.",
    overview:
      "Siemens is a global technology company whose Digital Industries business supplies automation hardware, industrial software and digitalization platforms to discrete and process manufacturers.",
    technologies:
      "Siemens covers the full automation stack: controllers and drives at the machine level, engineering and SCADA/HMI software for supervision, manufacturing operations management for the shopfloor, and edge and cloud platforms for data-driven optimisation.",
    products: ["SIMATIC controllers (S7-1200 / S7-1500)", "TIA Portal engineering", "WinCC SCADA & HMI", "SINAMICS drives", "SIMATIC Industrial Edge", "Opcenter manufacturing operations", "SCALANCE industrial networking"],
    applications: ["Factory and machine automation", "Process automation", "Production monitoring & MES integration", "Edge-based analytics and apps"],
    images: [I.plcSub, I.indusSub],
  },
  {
    slug: "rockwell-automation",
    name: "Rockwell Automation",
    category: "Automation & Control",
    domains: ["Industrial Automation", "Control Systems", "Smart Manufacturing"],
    website: "https://www.rockwellautomation.com",
    tagline: "Allen-Bradley controllers, FactoryTalk software and integrated control for connected enterprises.",
    overview:
      "Rockwell Automation provides industrial automation and digital transformation technology, best known for its Allen-Bradley control and power products and its FactoryTalk software portfolio.",
    technologies:
      "Its Logix controllers and Studio 5000 design environment sit at the centre of its Integrated Architecture, alongside visualisation, MES, process control and simulation software that link plant-floor data to enterprise systems.",
    products: ["Allen-Bradley ControlLogix / CompactLogix", "Studio 5000", "FactoryTalk software suite", "PlantPAx process automation", "Kinetix motion control", "Stratix industrial networking", "Emulate3D simulation"],
    applications: ["Discrete and hybrid manufacturing control", "Process control", "Motion and drive systems", "Plant-floor to enterprise data integration"],
    images: [I.autoCard, I.hmiSub],
  },
  {
    slug: "aveva",
    name: "AVEVA (Schneider Electric)",
    category: "Industrial Software & IIoT",
    domains: ["Industrial Software", "SCADA & HMI", "Operations Data"],
    website: "https://www.aveva.com",
    tagline: "Industrial software for design, operations and performance, part of the Schneider Electric group.",
    overview:
      "AVEVA is an industrial software company, part of the Schneider Electric group, offering software for engineering, operations, performance management and industrial intelligence.",
    technologies:
      "AVEVA's operations software spans HMI/SCADA, data historians and real-time data infrastructure, production management and operations control, alongside engineering and design applications for process and capital projects.",
    products: ["AVEVA System Platform", "AVEVA InTouch HMI", "AVEVA PI System", "AVEVA Production Management", "AVEVA Unified Operations Center", "AVEVA Engineering & Design software"],
    applications: ["Plant supervision and SCADA", "Time-series data historian", "Operational dashboards", "Asset and performance monitoring"],
    images: [I.mesSub, I.analySub],
  },
  {
    slug: "litmus-automation",
    name: "Litmus Automation",
    category: "Industrial Software & IIoT",
    domains: ["Industrial DataOps", "Edge Computing", "IIoT"],
    website: "https://litmus.io",
    tagline: "Edge data platform that connects, normalises and delivers industrial data at scale.",
    overview:
      "Litmus Automation develops Litmus Edge, an industrial DataOps and edge data platform for collecting and contextualising data from machines and systems.",
    technologies:
      "Litmus Edge connects to a broad range of PLCs and industrial protocols, normalises and models the data, runs analytics at the edge and publishes it to enterprise, cloud and AI systems, with central management of many edge deployments.",
    products: ["Litmus Edge", "Litmus Edge Manager", "Unified Namespace (UNS) capabilities", "Edge analytics and data modelling", "Cloud and enterprise integrations"],
    applications: ["Machine connectivity", "Unified Namespace architectures", "Edge data pipelines for AI", "Multi-site edge fleet management"],
    images: [I.litmusCard, I.litmusSub],
  },
  {
    slug: "velotic",
    name: "Velotic (formerly PTC Kepware)",
    category: "Industrial Software & IIoT",
    domains: ["Industrial Connectivity", "Industrial IoT", "Manufacturing Software"],
    website: "https://www.velotic.com",
    tagline: "Independent industrial software company behind Kepware, ThingWorx and Proficy.",
    overview:
      "Velotic is an industrial software company launched in 2026 that brings together Kepware and ThingWorx, formerly part of PTC, with the Proficy software business formerly part of GE Vernova.",
    technologies:
      "Kepware provides industrial connectivity between devices and applications, ThingWorx provides an industrial IoT application platform, and Proficy covers HMI/SCADA, historians and manufacturing operations software. The three remain distinct product lines under one company.",
    products: ["Kepware (KEPServerEX connectivity)", "ThingWorx IIoT platform", "Proficy iFIX / CIMPLICITY", "Proficy Historian", "Proficy Plant Applications"],
    applications: ["OPC and multi-protocol device connectivity", "IIoT applications and dashboards", "SCADA and historian systems", "Manufacturing operations management"],
    images: [I.kepwareCard, I.kepwareSub],
  },
  {
    slug: "ptc",
    name: "PTC",
    category: "Design, PLM & Digital Twin",
    domains: ["CAD", "PLM", "Product Engineering"],
    website: "https://www.ptc.com",
    tagline: "CAD, PLM and application lifecycle software for product engineering and service.",
    overview:
      "PTC is a software company focused on product design and lifecycle management, serving manufacturers that engineer, build and service complex products.",
    technologies:
      "PTC's portfolio connects 3D product design, product data and change management, requirements and embedded software engineering, and service lifecycle management, forming the digital thread between engineering and operations.",
    products: ["Creo CAD", "Onshape cloud CAD", "Windchill PLM", "Arena PLM", "Codebeamer ALM", "ServiceMax field service"],
    applications: ["3D product design", "Product data and change management", "Embedded software and systems engineering", "Service lifecycle management"],
    images: [I.twinSub, I.indusSub],
  },
  {
    slug: "dassault-systemes",
    name: "Dassault Systèmes",
    category: "Design, PLM & Digital Twin",
    domains: ["3D Design", "Simulation", "Virtual Twin"],
    website: "https://www.3ds.com",
    tagline: "3DEXPERIENCE platform for design, simulation and digital manufacturing.",
    overview:
      "Dassault Systèmes provides software for 3D design, simulation, product lifecycle and manufacturing operations, built around its 3DEXPERIENCE platform.",
    technologies:
      "Its portfolio links CAD and engineering, multiphysics simulation, and digital manufacturing planning and execution so that products and production systems can be designed, validated and optimised as virtual twins.",
    products: ["3DEXPERIENCE platform", "CATIA", "SOLIDWORKS", "SIMULIA simulation", "DELMIA digital manufacturing", "ENOVIA collaboration & PLM"],
    applications: ["Product and system design", "Simulation and validation", "Manufacturing process planning", "Virtual twins of products and plants"],
    images: [I.twinCard, I.visbotSub],
  },
  {
    slug: "tulip",
    name: "Tulip",
    category: "Industrial Software & IIoT",
    domains: ["Frontline Operations", "No-code Apps", "Connected Worker"],
    website: "https://tulip.co",
    tagline: "No-code frontline operations platform for connected, data-driven shopfloor teams.",
    overview:
      "Tulip is a frontline operations platform that lets manufacturers build and deploy apps for operators, connecting people, machines, devices and systems.",
    technologies:
      "Operations teams use a no-code app builder with connectors to machines, sensors and enterprise systems to deliver guided work instructions, quality checks, traceability and real-time operational analytics.",
    products: ["Tulip Frontline Operations Platform", "No-code app builder", "Machine and device connectivity", "Analytics and reporting", "Edge and IoT connectivity devices"],
    applications: ["Digital work instructions", "Quality and inspection workflows", "Production tracking and traceability", "Connected worker applications"],
    images: [I.hmiSub, I.mesSub],
  },
  {
    slug: "nvidia",
    name: "NVIDIA",
    category: "AI, Compute & Robotics",
    domains: ["Accelerated Computing", "Edge AI", "Robotics & Simulation"],
    website: "https://www.nvidia.com",
    tagline: "Accelerated computing, edge AI and simulation platforms for industrial AI and robotics.",
    overview:
      "NVIDIA develops GPU-accelerated computing platforms that power AI, simulation and robotics, from data-centre systems to embedded edge modules.",
    technologies:
      "For industry, NVIDIA offers embedded edge AI modules, vision AI frameworks, robotics development and simulation tools, and 3D collaboration and digital twin tooling, all built on the CUDA software stack.",
    products: ["Jetson edge AI modules", "Isaac robotics platform", "Omniverse 3D simulation & digital twins", "Metropolis vision AI", "CUDA and AI software stack", "RTX / data-centre GPUs"],
    applications: ["Edge AI and computer vision", "Robot perception and simulation", "Factory digital twins", "GPU-accelerated analytics"],
    images: [I.nvidiaSub, I.edgeintelSub],
    link: { label: "See Compute in Industries", to: "/industries/technology-license-solutions/compute-in-industries" },
  },
  {
    slug: "fanuc",
    name: "FANUC",
    category: "AI, Compute & Robotics",
    domains: ["Industrial Robots", "CNC", "Factory Automation"],
    website: "https://www.fanuc.co.jp/en/",
    tagline: "Industrial robots, CNC systems and ROBOMACHINEs for factory automation.",
    overview:
      "FANUC is a Japanese manufacturer of industrial robots, CNC controls and automated machines used across automotive, electronics, metals and general manufacturing.",
    technologies:
      "FANUC's robot range covers articulated, SCARA, delta and collaborative arms, supported by robot controllers, integrated vision, simulation software, and CNC systems and machines for machining.",
    products: ["Industrial robot range", "CRX collaborative robots", "CNC systems", "ROBODRILL, ROBOSHOT and ROBOCUT machines", "ROBOGUIDE simulation software", "FIELD system IoT platform"],
    applications: ["Welding, handling and assembly", "Machine tending", "Precision machining", "Robot cell simulation and programming"],
    images: [I.visbotSub, I.robotCard],
  },
  {
    slug: "unitree",
    name: "Unitree",
    category: "AI, Compute & Robotics",
    domains: ["Legged Robots", "Humanoids", "Robotics Research"],
    website: "https://www.unitree.com",
    tagline: "Quadruped and humanoid robots for research, inspection and embodied AI development.",
    overview:
      "Unitree Robotics is a robotics company known for quadruped robots and humanoid robots, widely used as platforms for research, education and embodied AI development.",
    technologies:
      "Its legged platforms combine high-torque joint actuators, onboard compute, sensors and open development interfaces, supporting motion control, perception and reinforcement-learning research.",
    products: ["Quadruped robots (Go2, B2 series)", "Humanoid robots (G1, H1 series)", "Dexterous hands and actuators", "LiDAR sensors"],
    applications: ["Embodied AI and robotics research", "Inspection and patrol prototyping", "Education and demonstration", "Locomotion and control development"],
    images: [I.embodiCard, I.cobotCard],
  },
  {
    slug: "claroty",
    name: "Claroty",
    category: "Industrial Cybersecurity",
    domains: ["OT Security", "Asset Visibility", "Threat Detection"],
    website: "https://claroty.com",
    tagline: "Cyber-physical systems security for industrial, healthcare and critical infrastructure.",
    overview:
      "Claroty is a cybersecurity company focused on protecting operational technology (OT), IoT and other cyber-physical systems.",
    technologies:
      "Claroty's platform discovers and profiles connected assets, assesses vulnerabilities and exposure, detects threats in industrial networks, and provides controlled remote access to operational environments.",
    products: ["Claroty xDome", "Continuous Threat Detection", "Secure Remote Access", "Industrial asset discovery and risk management"],
    applications: ["OT asset inventory", "Vulnerability and risk management", "Industrial network threat detection", "Secure third-party remote access"],
    images: [I.iotSub, I.sensSub],
  },
  {
    slug: "fortinet",
    name: "Fortinet",
    category: "Industrial Cybersecurity",
    domains: ["Network Security", "OT Security", "Security Fabric"],
    website: "https://www.fortinet.com",
    tagline: "Integrated network security and ruggedised firewalls for IT and OT environments.",
    overview:
      "Fortinet is a cybersecurity company providing network security, secure networking and security operations products through its Fortinet Security Fabric.",
    technologies:
      "For industrial environments Fortinet offers next-generation firewalls including ruggedised models, network access control, security monitoring and segmentation designed to protect connected plants and critical infrastructure.",
    products: ["FortiGate firewalls (incl. rugged series)", "Fortinet Security Fabric", "FortiNAC network access control", "FortiSIEM", "Secure SD-WAN"],
    applications: ["IT/OT network segmentation", "Industrial perimeter protection", "Network access control", "Security monitoring"],
    images: [I.kepwareHero, I.autoSub],
  },
];

export const getCompany = (slug) => ECOSYSTEM.find((c) => c.slug === slug) || null;
