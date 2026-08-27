import autosysCardImg from "@/assets/technologies/physical-ai/ojas-autosys-card.webp";
import cobotCardImg from "@/assets/technologies/physical-ai/ojas-colbot-card.webp";
import embodiCardImg from "@/assets/technologies/physical-ai/ojas-embodai-card.webp";
import intelmacCardImg from "@/assets/technologies/physical-ai/ojas-intelmac-card.webp";
import roboticCardImg from "@/assets/technologies/physical-ai/ojas-robotic-card.webp";
import autosysSubImg from "@/assets/technologies/physical-ai/ojas-autosys-sub.webp";
import cobotSubImg from "@/assets/technologies/physical-ai/ojas-colbot-sub.webp";
import embodiSubImg from "@/assets/technologies/physical-ai/ojas-embodai-sub.webp";
import intelmacSubImg from "@/assets/technologies/physical-ai/ojas-intelmac-sub.webp";
import roboticHeroImg from "@/assets/technologies/physical-ai/ojas-robotic-hero.webp";
import roboticSubImg from "@/assets/technologies/physical-ai/ojas-robotic-sub.webp";


import analyCardImg from "@/assets/technologies/ondevice-ai/ojas-analy-card.webp";
import analySubImg from "@/assets/technologies/ondevice-ai/ojas-analy-sub.webp";
import compCardImg from "@/assets/technologies/ondevice-ai/ojas-comp-card.webp";
import compSubImg from "@/assets/technologies/ondevice-ai/ojas-comp-sub.webp";
import edgecompCardImg from "@/assets/technologies/ondevice-ai/ojas-edgecomp-card.webp";
import edgecompSubImg from "@/assets/technologies/ondevice-ai/ojas-edgecomp-sub.webp";
import edgeintelCardImg from "@/assets/technologies/ondevice-ai/ojas-edgeintel-card.webp";
import edgeintelSubImg from "@/assets/technologies/ondevice-ai/ojas-edgeintel-sub.webp";
import realCardImg from "@/assets/technologies/ondevice-ai/ojas-real-card.webp";
import realSubImg from "@/assets/technologies/ondevice-ai/ojas-real-sub.webp";

import semiconductorimg from "@/assets/Industries/discrete-manufacturing/ojas-semiconducter-card.webp";
import aisemCardImg from "@/assets/technologies/semicon-engineering/ojas-aisem-card.webp";
import devcharCardImg from "@/assets/technologies/semicon-engineering/ojas-devchar-card.webp";
import testCardImg from "@/assets/technologies/semicon-engineering/ojas-test-card.webp";
import validCardImg from "@/assets/technologies/semicon-engineering/ojas-valid-card.webp";
import yieldCardImg from "@/assets/technologies/semicon-engineering/ojas-yield-card.webp";
import aisemSubImg from "@/assets/technologies/semicon-engineering/ojas-aisem-sub.webp";
import devcharSubImg from "@/assets/technologies/semicon-engineering/ojas-devchar-sub.webp";
import semdesSubImg from "@/assets/technologies/semicon-engineering/ojas-semdes-sub.webp";
import testSubImg from "@/assets/technologies/semicon-engineering/ojas-test-sub.webp";
import validSubImg from "@/assets/technologies/semicon-engineering/ojas-valid-sub.webp";
import yieldSubImg from "@/assets/technologies/semicon-engineering/ojas-yield-sub.webp";

import hmiCardImg from "@/assets/technologies/industrial-automation/ojas-hmi-card.webp";
import hmiSubImg from "@/assets/technologies/industrial-automation/ojas-hmi-sub.webp";
import indusCardImg from "@/assets/technologies/industrial-automation/ojas-indus-card.webp";
import indusSubImg from "@/assets/technologies/industrial-automation/ojas-indus-sub.webp";
import mesCardImg from "@/assets/technologies/industrial-automation/ojas-mes-card.webp";
import mesSubImg from "@/assets/technologies/industrial-automation/ojas-mes-sub.webp";
import plcCardImg from "@/assets/technologies/industrial-automation/ojas-plc-card.webp";
import plcSubImg from "@/assets/technologies/industrial-automation/ojas-plc-sub.webp";
import sensCardImg from "@/assets/technologies/industrial-automation/ojas-sens-card.webp";
import sensSubImg from "@/assets/technologies/industrial-automation/ojas-sens-sub.webp";
import visbotCardImg from "@/assets/technologies/industrial-automation/ojas-visbot-card.webp";
import visbotSubImg from "@/assets/technologies/industrial-automation/ojas-visbot-sub.webp";


import anomalyCardImg from "@/assets/technologies/ai-powered/ojas-anamoly-card.webp";
import anomalySubImg from "@/assets/technologies/ai-powered/ojas-anamoly-sub.webp";
import dataanlsCardImg from "@/assets/technologies/ai-powered/ojas-dataanls-card.webp";
import dataanlsSubImg from "@/assets/technologies/ai-powered/ojas-dataanls-sub.webp";
import genaiCardImg from "@/assets/technologies/ai-powered/ojas-genai-card.webp";
import genaiSubImg from "@/assets/technologies/ai-powered/ojas-genai-sub.webp";
import predCardImg from "@/assets/technologies/ai-powered/ojas-pred-card.webp";
import predSubImg from "@/assets/technologies/ai-powered/ojas-pred-sub.webp";
import textCardImg from "@/assets/technologies/ai-powered/ojas-text-card.webp";
import textSubImg from "@/assets/technologies/ai-powered/ojas-text-sub.webp";
import twinCardImg from "@/assets/technologies/ai-powered/ojas-twin-card.webp";
import twinSubImg from "@/assets/technologies/ai-powered/ojas-twin-sub.webp";
import visCardImg from "@/assets/technologies/ai-powered/ojas-vis-card.webp";
import visSubImg from "@/assets/technologies/ai-powered/ojas-vis-sub.webp";

// Centralized, data-driven content for the Technologies detail pages.
// ONE reusable template (TechnologyDetail) + this file = every Technology page.
// Keyed by technology slug; routes are generated from these keys, so adding a
// new technology here automatically creates its /technologies/<slug> page with
// no component or route changes.
//
// This is intentionally SEPARATE from the Industries data/template — Technologies
// use their own structure and their own (more R&D / forward-looking) layout.

const heroU = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

export const TECHNOLOGY_DETAILS = {
  "embodied-ai": {
    index: "3.1",
    eyebrow: "3.1 — Embodied AI (Physical AI)",
    title: "Embodied AI (Physical AI)",
    headline: "Bringing AI Into the Physical World",
    description:
      "Physical AI enables intelligent systems to understand and interact with the physical environment. OJAS combines AI models with sensors, cameras, edge computing and real-world data to develop solutions that can perceive, reason and respond to physical conditions.",
    image: embodiCardImg ,
    // Visual storytelling pipeline for the overview section. Data-driven so a
    // future technology can define its own stages.
    pipeline: ["AI", "Sensors", "Perception", "Reasoning", "Decision", "Physical Action"],
    example: {
      eyebrow: "OJAS Example",
      title: "AI-Powered Industrial Inspection",
      description:
        "OJAS can develop a Physical AI solution that observes a manufacturing environment through cameras and sensors, understands the condition of equipment or products, and makes intelligent decisions in real time.",
      detail:
        "For example, an AI-enabled inspection system can identify a manufacturing anomaly, determine its severity and trigger an appropriate response without relying entirely on manual intervention.",
      image:embodiSubImg ,
    },
    provides: {
      eyebrow: "What OJAS Provides",
      description:
        "Our R&D team can build technology demonstrators and Proofs of Concept to help customers understand how Physical AI can be applied to their specific operational challenges.",
      stages: ["Explore", "Prototype", "Demonstrate", "Engineer", "Deploy"],
    },
    cta: {
      title: "Prototype Physical AI with OJAS.",
      description:
        "Bring us an operational challenge — our R&D team will explore, prototype and demonstrate how Physical AI can be applied to your environment.",
    },
  },

  "edge-computing": {
  index: "3.2.1",
  eyebrow: "3.2.1 — Edge Computing",
  title: "Edge Computing",
  headline: "Bringing Computing Closer to the Machine",
  description:
    "Edge Computing places processing and intelligence closer to where data is generated rather than sending everything to a centralized cloud. OJAS engineers Edge AI solutions that bring AI processing directly to machines, cameras, sensors and operational environments.",
  image:edgecompCardImg ,

  pipeline: ["Machines", "Edge", "AI", "Enterprise / Cloud"],

  example: {
    eyebrow: "OJAS Example",
    title: "Industrial Edge Gateway",
    description:
      "OJAS can engineer an edge platform that collects data from PLCs, sensors, cameras and machines, processes the information locally and forwards only the required information to enterprise or cloud systems.",
    detail:
      "This creates a bridge between machines, edge computing, AI and enterprise or cloud platforms while enabling faster decisions and lower dependence on continuous cloud connectivity.",
    image:edgecompSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS explores Edge AI architectures, evaluates hardware and AI models, develops Proofs of Concept and demonstrates solutions before deployment into customer environments.",
    stages: [
      "Edge architecture design",
      "Edge hardware evaluation",
      "Industrial data acquisition",
      "Edge application development",
      "Cloud-to-edge integration",
      "Edge deployment",
    ],
  },

  cta: {
    title: "Bring Intelligence Closer to the Machine.",
    description:
      "Build an Edge AI architecture around your machines, sensors and operational environment with OJAS.",
  },
},

"edge-intelligence": {
  index: "3.2.2",
  eyebrow: "3.2.2 — Edge Intelligence",
  title: "Edge Intelligence",
  headline: "Turning Machine Data Into Local Intelligence",
  description:
    "Edge Intelligence combines edge computing with AI and analytics so machines and systems can interpret data locally and respond to changing conditions.",
  image:edgeintelCardImg ,

  pipeline: ["Normal", "Warning", "Anomaly", "Potential Failure"],

  example: {
    eyebrow: "OJAS Example",
    title: "Intelligent Machine Health Monitoring",
    description:
      "An edge device continuously receives vibration, temperature and electrical parameters from a machine. Instead of sending all raw data to the cloud, the Edge AI system analyzes the data locally and identifies abnormal behavior.",
    detail:
      "The system can immediately alert the operator or trigger an appropriate action as machine behavior changes from normal conditions toward warning, anomaly and potential failure.",
    image:edgeintelSubImg 
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS can develop Edge AI solutions that process machine information locally and provide real-time intelligence.",
    stages: [
      "AI model deployment at edge",
      "Sensor data processing",
      "Real-time anomaly detection",
      "Edge analytics",
      "Machine intelligence",
      "Edge-to-cloud integration",
    ],
  },

  cta: {
    title: "Turn Machine Data Into Local Intelligence.",
    description:
      "Bring intelligence closer to machines and respond to changing conditions in real time with OJAS.",
  },
},

"real-time-ai": {
  index: "3.2.3",
  eyebrow: "3.2.3 — Real-Time AI",
  title: "Real-Time AI",
  headline: "AI Decisions in Milliseconds",
  description:
    "Some applications cannot wait for data to travel to a remote server, be processed and return with a decision. OJAS engineers real-time AI solutions where data capture, AI inference and response happen close to the point of operation.",
  image:realCardImg ,

  pipeline: ["Capture", "Analyze", "Classify", "Decide", "Act"],

  example: {
    eyebrow: "OJAS Example",
    title: "Real-Time AI Quality Inspection",
    description:
      "A camera captures a product moving through a production line. The Edge AI system can analyze the product and make a decision within milliseconds.",
    detail:
      "The system can identify a defect and immediately trigger a reject mechanism or notify the production system.",
    image:realSubImg,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS engineers low-latency AI systems for applications where rapid inference and response are critical.",
    stages: [
      "Real-time inference",
      "AI model optimization",
      "Low-latency processing",
      "Vision AI",
      "Event detection",
      "Real-time industrial integration",
    ],
  },

  cta: {
    title: "Make AI Decisions at the Point of Action.",
    description:
      "Build low-latency AI systems that can sense, analyze and respond within real-world operational environments.",
  },
},

"computer-vision": {
  index: "3.2.4",
  eyebrow: "3.2.4 — Computer Vision",
  title: "Computer Vision",
  headline: "Giving Machines the Ability to See",
  description:
    "Computer Vision enables machines to interpret images and video and convert visual information into actionable intelligence. OJAS can combine industrial cameras, AI models, Edge Computing and automation systems to create real-time vision solutions.",
  image:edgecompCardImg  ,

  pipeline: ["Camera", "AI Vision", "Detection", "Decision", "Industrial Action"],

  example: {
    eyebrow: "OJAS Example",
    title: "AI-Powered Visual Inspection",
    description:
      "A production line camera continuously captures products. The Edge AI model identifies defects, missing components, incorrect assembly, surface abnormalities and product orientation.",
    detail:
      "The result can be sent directly to PLC, MES or SCADA systems for action and traceability.",
    image:edgecompSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS develops and integrates computer vision systems for real-time inspection, detection and industrial intelligence.",
    stages: [
      "Vision system design",
      "Camera and sensor selection",
      "AI model development",
      "Edge deployment",
      "Defect detection",
      "Object detection",
      "Video analytics",
      "Industrial system integration",
    ],
  },

  cta: {
    title: "Give Your Machines the Ability to See.",
    description:
      "Build production-grade computer vision systems for inspection, monitoring and industrial action with OJAS.",
  },
},

"edge-analytics": {
  index: "3.2.5",
  eyebrow: "3.2.5 — Edge Analytics",
  title: "Edge Analytics",
  headline: "From Raw Data to Actionable Insight",
  description:
    "Industrial environments generate enormous amounts of machine and sensor data. Instead of transferring every data point to the cloud, OJAS can process and analyze critical information at the edge to provide real-time operational intelligence.",
  image:edgecompCardImg ,

  pipeline: [
    "PLC + Sensors",
    "Machines",
    "Vision",
    "Production Data",
    "Edge Intelligence",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "Edge-Based Production Analytics",
    description:
      "An edge system collects PLC, sensor, machine, vision and production data and generates real-time insights.",
    detail:
      "Insights can include production rate, machine utilization, downtime, OEE, abnormal conditions and quality trends. This information can then be synchronized with enterprise analytics or cloud platforms.",
    image:edgecompSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS can process operational data at the edge and provide real-time analytics for connected industrial environments.",
    stages: [
      "Industrial data processing",
      "Real-time analytics",
      "OEE analytics",
      "Machine analytics",
      "Event processing",
      "Edge dashboards",
      "Edge-to-cloud data pipelines",
    ],
  },

  cta: {
    title: "Turn Edge Data Into Operational Intelligence.",
    description:
      "Connect machine and production data to real-time intelligence at the point where operations happen.",
  },
},

"mes": {
  index: "3.3.1",
  eyebrow: "3.3.1 — MES",
  title: "MES",
  headline: "Connecting Production Operations With Business Intelligence",
  description:
    "MES provides the operational layer between the shopfloor and enterprise systems. OJAS helps customers implement and integrate MES solutions to improve production visibility, traceability and operational control.",
  image:mesCardImg ,

  pipeline: [
    "Machines",
    "PLCs",
    "MES",
    "Production Intelligence",
    "Enterprise",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "Connected Production Tracking",
    description:
      "OJAS can integrate production machines, PLCs, operators and quality systems into an MES environment that provides real-time visibility into production status, work orders, quality results, material traceability, downtime and OEE.",
    detail:
      "This creates a connected operational layer between production systems and enterprise operations.",
    image:mesSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS helps organizations connect production operations with enterprise systems through integrated MES environments.",
    stages: [
      "MES Integration",
      "Production Tracking",
      "Traceability",
      "OEE",
      "Quality Integration",
      "ERP/MES Connectivity",
    ],
  },

  cta: {
    title: "Connect Production With Business Intelligence.",
    description:
      "Build connected production operations with better visibility, traceability and control.",
  },
},

"scada": {
  index: "3.3.2",
  eyebrow: "3.3.2 — SCADA",
  title: "SCADA",
  headline: "Making Industrial Operations Visible in Real Time",
  description:
    "SCADA systems provide centralized monitoring and control of industrial processes. OJAS engineers SCADA solutions that bring machine and process information together into a unified operational view.",

  pipeline: ["Equipment", "Process", "Alarm", "Trend", "Performance"],

  example: {
    eyebrow: "OJAS Example",
    title: "Intelligent Plant Monitoring",
    description:
      "OJAS can integrate PLCs, sensors and equipment into a SCADA platform that provides operators with real-time visibility into equipment, processes, alarms, trends and performance.",
    detail:
      "Advanced analytics can then be added to the SCADA environment to move from simple monitoring toward intelligent decision support.",
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS engineers SCADA environments that connect industrial equipment and process information into unified operational views.",
    stages: [
      "SCADA Development",
      "PLC Integration",
      "HMI Integration",
      "Alarm Management",
      "Historical Data",
      "Plant Dashboards",
    ],
  },

  cta: {
    title: "Make Industrial Operations Visible.",
    description:
      "Connect industrial processes, equipment and operational data into a unified real-time view.",
  },
},

"plc": {
  index: "3.3.3",
  eyebrow: "3.3.3 — PLC",
  title: "PLC",
  headline: "Engineering the Control Layer of Industrial Operations",
  description:
    "PLCs are at the heart of industrial automation. OJAS provides engineering services around PLC-based control systems, from application development and integration to modernization and optimization.",
  image:plcCardImg ,

  pipeline: ["Sensors", "PLC", "SCADA", "MES", "Analytics"],

  example: {
    eyebrow: "OJAS Example",
    title: "PLC Modernization",
    description:
      "An existing production line may contain aging controllers, fragmented logic and limited connectivity. OJAS can help modernize the control architecture.",
    detail:
      "The PLC layer can be connected to sensors, SCADA, MES and analytics, allowing existing automation infrastructure to become part of a connected industrial ecosystem.",
    image:plcCardImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS provides engineering and integration services around PLC-based industrial control systems.",
    stages: [
      "PLC programming",
      "PLC modernization",
      "Control logic development",
      "PLC-SCADA integration",
      "PLC-MES integration",
      "Commissioning support",
      "Legacy automation migration",
    ],
    image:plcSubImg ,
  },

  cta: {
    title: "Modernize the Industrial Control Layer.",
    description:
      "Connect existing PLC infrastructure with modern industrial systems and intelligence.",
  },
},

"sensors-instrumentation": {
  index: "3.3.4",
  eyebrow: "3.3.4 — Sensors & Instrumentation",
  title: "Sensors & Instrumentation",
  headline: "Giving Machines the Ability to Sense",
  description:
    "Sensors are the foundation of industrial intelligence. OJAS helps customers identify, integrate and utilize the right instrumentation to capture meaningful information from machines and processes.",
  image:sensCardImg ,

  pipeline: ["Sensors", "Data Acquisition", "Edge", "Analytics", "Machine Intelligence"],

  example: {
    eyebrow: "OJAS Example",
    title: "Machine Health Monitoring",
    description:
      "Sensors can continuously capture vibration, temperature, pressure, current, flow, speed and position.",
    detail:
      "OJAS can connect this information to edge computing and analytics platforms to transform raw sensor signals into actionable machine intelligence.",
    image:sensSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS builds the sensing layer required to capture meaningful machine and process information.",
    stages: [
      "Sensor Selection",
      "Instrumentation Integration",
      "Data Acquisition",
      "Condition Monitoring",
      "Sensor-to-Edge Connectivity",
    ],
  },

  cta: {
    title: "Build the Sensing Layer of Industrial Intelligence.",
    description:
      "Connect machines and processes to the data required for intelligent operations.",
  },
},

"dcs": {
  index: "3.3.5",
  eyebrow: "3.3.5 — DCS",
  title: "DCS",
  headline: "Intelligent Control for Complex Process Operations",
  description:
    "DCS platforms are critical for large-scale and continuous process operations where thousands of control points may need to operate reliably and safely.",

  pipeline: ["Process Control", "Process Visibility", "Process Intelligence"],

  example: {
    eyebrow: "OJAS Example",
    title: "Process Intelligence Layer",
    description:
      "OJAS can connect DCS process data with analytics and AI systems to identify process deviations, abnormal operating conditions, energy inefficiencies, equipment behavior and production trends.",
    detail:
      "This creates a path from process control to process visibility and ultimately process intelligence.",
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS provides engineering and integration services around DCS environments and connects process control with modern data and analytics platforms.",
    stages: [
      "DCS Integration",
      "Process Monitoring",
      "Data Integration",
      "Analytics",
      "Control Optimization",
    ],
  },

  cta: {
    title: "Connect Process Control With Intelligence.",
    description:
      "Modernize process operations by connecting DCS environments with data, analytics and AI.",
  },
},

"hmi": {
  index: "3.3.6",
  eyebrow: "3.3.6 — HMI",
  title: "HMI",
  headline: "Putting Industrial Intelligence in the Hands of Operators",
  description:
    "HMI provides the interface between people and machines. OJAS develops operator interfaces that present the right information at the right time.",
  image :hmiCardImg ,

  pipeline: [
    "Machine Status",
    "Critical Alerts",
    "Production Status",
    "Quality",
    "Performance",
    "Recommended Action",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "Intelligent Operator Dashboard",
    description:
      "Instead of displaying hundreds of raw machine parameters, an intelligent HMI can highlight machine status, critical alerts, production status, quality and performance.",
    detail:
      "The interface can present recommended action so operators can respond faster and make better decisions.",
    image:hmiSubImg ,
  },


  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS develops operator interfaces that simplify complex industrial information and support faster operational decisions.",
    stages: [
      "HMI development",
      "Operator dashboards",
      "Alarm visualization",
      "Process visualization",
      "Real-time monitoring",
      "HMI-SCADA integration",
    ],
  },

  cta: {
    title: "Put Intelligence in the Operator's Hands.",
    description:
      "Create intuitive interfaces that turn complex machine information into actionable operational insight.",
  },
},

"industrial-networking": {
  index: "3.3.7",
  eyebrow: "3.3.7 — Industrial Networking",
  title: "Industrial Networking",
  headline: "Connecting Machines Across the Industrial Ecosystem",
  description:
    "Modern factories contain machines, PLCs, robots, sensors, SCADA, MES and enterprise systems from multiple vendors. OJAS helps establish the connectivity required to move information reliably across this ecosystem.",
  image:indusCardImg ,

  pipeline: [
    "Machines",
    "PLCs",
    "Industrial Network",
    "Edge",
    "SCADA / MES",
    "Cloud / Enterprise",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "Connected Factory Network",
    description:
      "A typical OJAS architecture could connect machines, PLCs, industrial networks, edge systems, SCADA, MES and cloud or enterprise platforms.",
    detail:
      "This enables secure and structured movement of operational data across the factory.",
    image:indusSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS establishes connectivity across the industrial ecosystem to enable reliable operational data movement.",
    stages: [
      "Industrial Connectivity",
      "OT/IT Integration",
      "Protocol Integration",
      "Edge Connectivity",
      "Network Architecture",
      "Data Infrastructure",
    ],
  },

  cta: {
    title: "Connect the Industrial Ecosystem.",
    description:
      "Build the connectivity foundation required for connected, visible and intelligent industrial operations.",
  },
},

"robotics-motion-control": {
  index: "3.3.8",
  eyebrow: "3.3.8 — Robotics & Motion Control",
  title: "Robotics & Motion Control",
  headline: "Precision Automation With Intelligent Motion",
  description:
    "Robotics and motion control enable machines to perform precise, repeatable and complex operations. OJAS combines industrial robotics, motion control, sensors, vision and AI to develop intelligent automation solutions.",
  image:visbotCardImg ,

  pipeline: ["Camera", "AI / Vision", "Controller", "Motion", "Robot", "Feedback"],

  example: {
    eyebrow: "OJAS Example",
    title: "Vision-Guided Robotic Workstation",
    description:
      "A robotic workstation can combine a camera, AI and vision, controller, motion system, robot and feedback.",
    detail:
      "The vision system identifies the object, determines its position and provides information to the robot so it can perform the required operation.",
    image:visbotSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS combines robotics, motion control, sensing, vision and AI to develop intelligent automation solutions.",
    stages: [
      "Robot integration",
      "Motion control",
      "Vision-guided robotics",
      "Robotic workstation development",
      "Robot-PLC integration",
      "AI-assisted automation",
    ],
  },

  cta: {
    title: "Build Intelligent Motion Systems.",
    description:
      "Combine robotics, motion control, vision and AI to create more adaptive industrial automation.",
  },
},

"vision-analytics": {
  index: "3.4.1",
  eyebrow: "3.4.1 — Vision Analytics",
  title: "Vision Analytics",
  headline: "Turning Machine Vision Into Manufacturing Intelligence",
  description:
    "Vision Analytics enables machines to understand what is happening visually on the production floor. OJAS combines industrial cameras, computer vision and AI models to identify defects, recognize objects, monitor processes and detect visual anomalies in real time.",
  image:visCardImg ,

  pipeline: ["Camera", "AI", "Detection", "Decision", "Action"],

  example: {
    eyebrow: "OJAS Example",
    title: "AI Quality Inspection",
    description:
      "A production camera continuously captures products moving through a manufacturing line. AI analyzes each product and identifies surface defects, missing components, incorrect assembly, dimensional abnormalities and product orientation.",
    detail:
      "The result can be sent directly to the PLC, MES or operator system for immediate action.",
    image:visSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS combines computer vision and AI with edge deployment and industrial integration to create real-time manufacturing intelligence.",
    stages: [
      "Computer Vision",
      "AI Models",
      "Edge Deployment",
      "Defect Detection",
      "Object Detection",
      "Vision Integration",
    ],
  },

  cta: {
    title: "Turn Machine Vision Into Manufacturing Intelligence.",
    description:
      "Connect visual intelligence directly to production operations and quality decisions.",
  },
},

"data-analytics": {
  index: "3.4.2",
  eyebrow: "3.4.2 — Data Analytics",
  title: "Data Analytics",
  headline: "Turning Production Data Into Operational Intelligence",
  description:
    "Every machine generates data, but raw data alone does not improve manufacturing performance. OJAS brings together data from PLCs, SCADA, MES, sensors, machines and production systems to create a unified view of shopfloor performance.",
  image:dataanlsCardImg ,

  pipeline: [
    "Production",
    "Quality",
    "Downtime",
    "OEE",
    "Energy",
    "Equipment Performance",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "Production Intelligence Dashboard",
    description:
      "A production dashboard can provide real-time visibility into production, quality, downtime, OEE, energy and equipment performance.",
    detail:
      "This enables engineers and operators to identify bottlenecks and make faster, data-driven decisions.",
    image:dataanlsSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS connects shopfloor data sources into operational analytics and unified production intelligence.",
    stages: [
      "Production analytics",
      "OEE analytics",
      "Machine analytics",
      "Quality analytics",
      "Energy analytics",
      "Operational dashboards",
      "Data integration",
    ],
  },

  cta: {
    title: "Turn Shopfloor Data Into Decisions.",
    description:
      "Create a unified view of production performance and help teams make faster, data-driven decisions.",
  },
},

"text-analytics": {
  index: "3.4.3",
  eyebrow: "3.4.3 — Text Analytics",
  title: "Text Analytics",
  headline: "Unlocking Intelligence From Industrial Documents and Text",
  description:
    "Manufacturing organizations generate large amounts of valuable information through maintenance logs, work instructions, quality reports, inspection records, manuals and engineering documentation. OJAS uses AI and language technologies to turn this unstructured information into searchable and actionable intelligence.",
  image:textCardImg ,

  pipeline: ["Industrial Documents", "AI", "Knowledge", "Search", "Actionable Guidance"],

  example: {
    eyebrow: "OJAS Example",
    title: "AI Maintenance Assistant",
    description:
      "An engineer can ask what the recommended checks are when a machine shows a high-temperature alarm.",
    detail:
      "The AI system can retrieve relevant information from approved maintenance manuals, operating procedures and historical records and provide the engineer with contextual guidance.",
    image:textSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS applies AI and language technologies to industrial documents, records and operational knowledge.",
    stages: [
      "Document Intelligence",
      "Knowledge Search",
      "AI Assistance",
      "Contextual Guidance",
    ],
  },

  cta: {
    title: "Make Industrial Knowledge Accessible.",
    description:
      "Turn industrial documents and operational knowledge into searchable and actionable intelligence.",
  },
},

"predictive-analytics": {
  index: "3.4.4",
  eyebrow: "3.4.4 — Predictive Analytics",
  title: "Predictive Analytics",
  headline: "Move From Reactive to Predictive Operations",
  description:
    "Predictive Analytics uses historical and real-time data to identify patterns that can indicate future equipment, quality or production problems.",
  image:predCardImg ,

  pipeline: ["Detect", "Predict", "Plan", "Prevent"],

  example: {
    eyebrow: "OJAS Example",
    title: "Predictive Equipment Health",
    description:
      "Machine parameters such as vibration, temperature, pressure, current and operating conditions are continuously analyzed.",
    detail:
      "The system identifies changing patterns and provides an early indication that equipment performance may be degrading. Instead of Failure → Repair, the goal becomes Detect → Predict → Plan → Prevent.",
    image:predSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS applies predictive analytics to equipment, quality and production data to identify potential problems earlier.",
    stages: [
      "Predictive maintenance",
      "Equipment health analytics",
      "Quality prediction",
      "Production forecasting",
      "Failure prediction",
      "Time-series analytics",
    ],
  },

  cta: {
    title: "Move From Reactive to Predictive.",
    description:
      "Use production and equipment data to identify changing conditions before they become operational problems.",
  },
},

"anomaly-detection": {
  index: "3.4.5",
  eyebrow: "3.4.5 — Anomaly Detection",
  title: "Anomaly Detection",
  headline: "Identify What Shouldn't Be Happening",
  description:
    "Manufacturing systems often generate complex patterns where abnormal behavior can be difficult to detect using fixed thresholds alone. OJAS applies AI and analytics to identify deviations from normal operating behavior.",
  image:anomalyCardImg ,

  pipeline: ["Normal Behavior", "Pattern Analysis", "Deviation", "Alert"],

  example: {
    eyebrow: "OJAS Example",
    title: "Intelligent Process Monitoring",
    description:
      "An AI model learns the normal operating pattern of a machine or process.",
    detail:
      "When the system detects an unusual combination of parameters, it can flag the event even when no individual parameter has crossed a traditional alarm threshold.",
    image:anomalySubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS applies AI-based anomaly detection to identify deviations from normal industrial behavior.",
    stages: [
      "AI-Based Anomaly Detection",
      "Pattern Recognition",
      "Condition Monitoring",
      "Event Detection",
      "Real-Time Alerts",
    ],
  },

  cta: {
    title: "Detect What Traditional Thresholds Miss.",
    description:
      "Identify meaningful deviations from normal machine and process behavior using AI and analytics.",
  },
},

"digital-twins": {
  index: "3.4.6",
  eyebrow: "3.4.6 — Digital Twins",
  title: "Digital Twins",
  headline: "Create a Digital View of the Physical Operation",
  description:
    "Digital Twins connect physical assets, machines or processes with their digital representation. OJAS can combine industrial data, sensors, automation systems, simulation and analytics to create digital representations of equipment and operational environments.",
  image:twinCardImg ,

  pipeline: [
    "Physical Operation",
    "Industrial Data",
    "Digital Twin",
    "Simulation",
    "Optimization",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "Digital Production Line",
    description:
      "A digital representation of a production line can provide visibility into machine status, production flow, bottlenecks, equipment behavior, process conditions and performance trends.",
    detail:
      "This can also support simulation and optimization before changes are introduced to the physical production environment.",
    image:twinSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS combines industrial data, sensors, automation, simulation and analytics to create digital representations of operational environments.",
    stages: [
      "Asset digital twins",
      "Production-line digital twins",
      "Real-time data integration",
      "Simulation",
      "Performance visualization",
      "Process optimization",
    ],
  },

  cta: {
    title: "Create a Digital View of Your Operation.",
    description:
      "Model physical operations digitally to improve visibility, simulation and optimization.",
  },
},

"generative-ai": {
  index: "3.4.7",
  eyebrow: "3.4.7 — Generative AI",
  title: "Generative AI",
  headline: "Making Industrial Knowledge Accessible Through Natural Language",
  description:
    "Generative AI can provide a new interface between people and complex industrial information. OJAS explores how Generative AI can help engineers, operators and maintenance teams interact with production data, technical documents and operational knowledge using natural language.",
  image:genaiCardImg ,

  pipeline: [
    "Approved Data",
    "AI",
    "Context",
    "Answer",
    "Human Oversight",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "Industrial Engineering Copilot",
    description:
      "An engineer could ask why Line 3 experienced repeated downtime yesterday. The system could analyze approved production, machine and maintenance data and summarize relevant events.",
    detail:
      "Another example is asking for the maintenance procedure for equipment. The AI can retrieve the relevant approved documentation and present the information in a concise format. OJAS emphasizes Grounded AI + Approved Data + Guardrails + Human Oversight.",
    image:genaiSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS explores grounded Generative AI applications for industrial workflows rather than unrestricted chatbot experiences.",
    stages: [
      "Industrial Copilots",
      "Knowledge Assistants",
      "RAG",
      "Document Intelligence",
      "Natural Language Analytics",
      "AI Agents",
    ],
  },

  cta: {
    title: "Bring Industrial Knowledge Into the Conversation.",
    description:
      "Build grounded AI experiences that help engineers, operators and maintenance teams interact with approved industrial information.",
  },
},

"semiconductor-design": {
  index: "3.5.1",
  eyebrow: "3.5.1 — Semiconductor Design",
  title: "Semiconductor Design",
  headline: "Engineering Support Across the Silicon Lifecycle",
  description:
    "OJAS can provide engineering support for semiconductor development workflows, helping teams improve engineering productivity and accelerate development activities.",
  image:semiconductorimg ,

  example: {
    eyebrow: "OJAS Capability",
    title: "Semiconductor Development Support",
    description:
      "OJAS brings semiconductor engineering expertise across design support and development workflows.",
    detail:
      "The focus includes engineering automation, data analysis and design verification support.",
    image:semdesSubImg ,
  },

  provides: {
    eyebrow: "Focus",
    description:
      "OJAS supports semiconductor development activities across engineering and design workflows.",
    stages: [
      "Design Support",
      "Engineering Automation",
      "Data Analysis",
      "Design Verification Support",
    ],
  },

  cta: {
    title: "Accelerate Semiconductor Engineering.",
    description:
      "Apply engineering expertise, automation and analytics across semiconductor development workflows.",
  },
},

"test-engineering": {
  index: "3.5.2",
  eyebrow: "3.5.2 — Test Engineering",
  title: "Test Engineering",
  headline: "Engineering Better Semiconductor Tests",
  description:
    "OJAS provides semiconductor test engineering capabilities covering test development, automation, characterization and production test support.",
  image:testCardImg ,

  example: {
    eyebrow: "OJAS Example",
    title: "Automated Test Flows",
    description:
      "OJAS can support development of automated test flows that improve test coverage, reduce test time and generate structured engineering data for analysis.",
    detail:
      "The focus spans automated test development, characterization and production test support.",
    image:testSubImg ,
  },

  provides: {
    eyebrow: "Focus",
    description:
      "OJAS provides semiconductor test engineering capabilities across development and optimization workflows.",
    stages: [
      "ATE",
      "Test Development",
      "Test Automation",
      "Test Optimization",
    ],
  },

  cta: {
    title: "Engineer Better Semiconductor Tests.",
    description:
      "Improve semiconductor test workflows through engineering, automation and structured test data.",
  },
},

"device-characterization": {
  index: "3.5.3",
  eyebrow: "3.5.3 — Device Characterization",
  title: "Device Characterization",
  headline: "Understanding Silicon Behavior Across Conditions",
  description:
    "Device characterization helps engineering teams understand how silicon behaves across voltage, temperature, frequency and other operating conditions.",
  image:devcharCardImg  ,


  example: {
    eyebrow: "OJAS Example",
    title: "Automated Characterization Workflows",
    description:
      "Automated characterization workflows can collect large volumes of device measurements and generate engineering insights across operating conditions.",
    detail:
      "The approach helps engineering teams understand device behavior using structured measurement and analysis.",
    image:devcharSubImg  ,
  },

  provides: {
    eyebrow: "Focus",
    description:
      "OJAS supports device characterization through measurement automation and engineering data analysis.",
    stages: [
      "PVT Characterization",
      "Measurement Automation",
      "Data Analysis",
      "Device Performance",
    ],
  },

  cta: {
    title: "Understand Silicon Behavior With Data.",
    description:
      "Automate characterization workflows and turn device measurements into engineering insight.",
  },
},

"validation-verification": {
  index: "3.5.4",
  eyebrow: "3.5.4 — Validation & Verification",
  title: "Validation & Verification",
  headline: "From Silicon to Confidence",
  description:
    "OJAS supports validation activities that help engineering teams verify device behavior against expected specifications and operating requirements.",
  image:validCardImg ,

  example: {
    eyebrow: "OJAS Capability",
    title: "Silicon Validation",
    description:
      "OJAS supports engineering teams in validating device behavior against specifications and operating requirements.",
    detail:
      "The focus includes functional validation, test automation, debug, correlation and engineering analysis.",
    image:validSubImg ,
  },

  provides: {
    eyebrow: "Focus",
    description:
      "OJAS supports structured validation and verification workflows across semiconductor engineering.",
    stages: [
      "Functional Validation",
      "Test Automation",
      "Debug",
      "Correlation",
      "Engineering Analysis",
    ],
  },

  cta: {
    title: "Move From Silicon to Confidence.",
    description:
      "Support semiconductor validation and verification with structured testing, automation and engineering analysis.",
  },
},

"yield-analytics": {
  index: "3.5.5",
  eyebrow: "3.5.5 — Yield Analytics",
  title: "Yield Analytics",
  headline: "Turning Semiconductor Test Data Into Insight",
  description:
    "Semiconductor manufacturing generates large volumes of test data. OJAS can apply analytics to identify yield patterns, failure trends and potential process or test-related issues.",
  image:yieldCardImg ,

  pipeline: [
    "Yield Trends",
    "Failure Patterns",
    "Outliers",
    "Root-Cause Candidates",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "Yield & Failure Analysis",
    description:
      "OJAS can analyze wafer, lot and test data to identify yield trends, failure patterns, outliers and potential root-cause candidates.",
    detail:
      "This creates structured engineering insight from semiconductor test data.",
    image:yieldSubImg 
  },

  provides: {
    eyebrow: "Focus",
    description:
      "OJAS applies analytics to semiconductor test and production data.",
    stages: [
      "Yield Analysis",
      "STDF Data",
      "Failure Analysis",
      "Statistical Analytics",
      "Outlier Detection",
    ],
  },

  cta: {
    title: "Turn Semiconductor Test Data Into Yield Intelligence.",
    description:
      "Apply analytics to identify patterns, failures and potential root causes across semiconductor data.",
  },
},

"ai-semiconductor-engineering": {
  index: "3.5.6",
  eyebrow: "3.5.6 — AI for Semiconductor Engineering",
  title: "AI for Semiconductor Engineering",
  headline: "Applying AI to Engineering Workflows",
  description:
    "OJAS explores how AI can assist semiconductor engineers with test development, data analysis, documentation, debugging and engineering knowledge.",
  image:aisemCardImg ,

  pipeline: [
    "Engineering Data",
    "AI Analysis",
    "Pattern Detection",
    "Engineering Insight",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "AI Engineering Assistant",
    description:
      "An AI engineering assistant could analyze test data, identify unusual patterns and help engineers investigate potential failure mechanisms.",
    detail:
      "AI can be applied to engineering workflows involving test development, data analysis, documentation, debugging and engineering knowledge.",
    image:aisemSubImg 
  },

  provides: {
    eyebrow: "Focus",
    description:
      "OJAS explores AI-assisted capabilities for semiconductor engineering workflows.",
    stages: [
      "AI-Assisted Test Development",
      "Engineering Analytics",
      "Knowledge Assistants",
      "Automated Analysis",
    ],
  },

  cta: {
    title: "Bring AI Into Semiconductor Engineering.",
    description:
      "Explore AI-assisted workflows that help semiconductor engineers analyze data, develop tests and access engineering knowledge.",
  },
},

"robotics-ai": {
  index: "3.1.2",
  eyebrow: "3.1.2 — Robotics AI",
  title: "Robotics AI",
  headline: "Making Robots More Intelligent",
  description:
    "Robotics AI combines robotic systems with artificial intelligence to enable machines to perceive their environment, make decisions and perform tasks with greater adaptability. OJAS works with existing robotic platforms and integrates AI capabilities to address customer-specific automation and intelligence requirements.",
  image: roboticHeroImg  ,

  pipeline: [
    "Perception",
    "AI",
    "Decision",
    "Robotic Control",
    "Task Execution",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "AI-Guided Robotic Inspection",
    description:
      "Consider a production environment where a robot needs to inspect different components arriving at a workstation. OJAS can integrate computer vision, AI and robotic control so the system can identify the component, determine its orientation, inspect it for defects and guide the robot to perform the required operation.",
    detail:
      "The objective is not simply to automate a robot, but to make the robot intelligent enough to adapt to the task.",
    image: roboticSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS integrates AI capabilities with existing robotic platforms to address customer-specific automation and intelligence requirements.",
    stages: [
      "AI integration with robotic systems",
      "Vision-guided robotics",
      "Robotic inspection",
      "Intelligent task execution",
      "Robotics Proofs of Concept",
    ],
  },

  cta: {
    title: "Make Robots More Intelligent.",
    description:
      "Bring AI, computer vision and intelligent control into robotic systems to create more adaptive automation.",
  },
},

"autonomous-systems": {
  index: "3.1.3",
  eyebrow: "3.1.3 — Autonomous Systems",
  title: "Autonomous Systems",
  headline: "Enabling Machines to Sense, Decide and Act",
  description:
    "Autonomous systems are designed to perceive their surroundings, make decisions and perform tasks with limited human intervention. OJAS develops technology solutions that combine sensors, computer vision, AI, edge computing, navigation and control systems to enable autonomous operation.",
  image:autosysCardImg ,

  pipeline: [
    "Perception",
    "Localization",
    "Decision",
    "Navigation",
    "Action",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "Autonomous Inspection System",
    description:
      "Imagine a large industrial facility where critical assets need to be inspected regularly. OJAS can develop an autonomous inspection solution where a mobile platform navigates through predefined areas, identifies equipment using vision and sensors, captures inspection data and uses AI to detect abnormalities.",
    detail:
      "The system can then return actionable information to the maintenance team without requiring an operator to manually inspect every asset.",
    image:autosysSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS can prototype and demonstrate autonomous capabilities before integrating them into a customer's operational environment.",
    stages: [
      "Perception",
      "Localization",
      "Decision",
      "Navigation",
      "Action",
    ],
  },

  cta: {
    title: "Build Machines That Can Sense, Decide and Act.",
    description:
      "Explore and prototype autonomous capabilities that combine perception, AI, navigation and control for real-world operations.",
  },
},

"intelligent-machines": {
  index: "3.1.4",
  eyebrow: "3.1.4 — Intelligent Machines",
  title: "Intelligent Machines",
  headline: "Transforming Machines Into Intelligent Systems",
  description:
    "An intelligent machine goes beyond traditional automation. It can sense its environment, interpret information, make decisions and continuously improve how it performs its task. OJAS combines AI, sensors, edge computing, industrial automation and machine data to add intelligence to existing machines and equipment.",
  image:intelmacCardImg ,

  pipeline: [
    "Sensing",
    "Data",
    "AI Analysis",
    "Decision",
    "Intelligent Control",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "Intelligent Manufacturing Machine",
    description:
      "A production machine can continuously monitor its own operating parameters such as temperature, vibration, pressure, cycle time and power consumption. OJAS can develop an intelligence layer that analyzes this data in real time, identifies abnormal operating conditions and predicts potential performance degradation.",
    detail:
      'Instead of simply reporting "Machine parameter out of range", the system can provide: "Machine behavior indicates an increasing probability of bearing degradation." This moves the machine from automation → awareness → intelligence.',
    image:intelmacSubImg  ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS adds intelligence to existing machines and equipment by combining machine data, sensors, Edge AI, predictive analytics and intelligent control.",
    stages: [
      "Machine intelligence",
      "Sensor integration",
      "Edge AI",
      "Predictive analytics",
      "Intelligent control",
      "Machine-data integration",
    ],
  },

  cta: {
    title: "Transform Machines Into Intelligent Systems.",
    description:
      "Add sensing, AI and intelligence to existing machines so they can understand their operating conditions and respond more intelligently.",
  },
},

"collaborative-robotics": {
  index: "3.1.5",
  eyebrow: "3.1.5 — Collaborative Robotics",
  title: "Collaborative Robotics",
  headline: "Intelligence for Human-Robot Collaboration",
  description:
    "Collaborative robotics enables humans and robots to work together within shared operational environments. OJAS focuses on integrating AI, computer vision, sensing and robotic systems to make collaborative operations safer, more flexible and more intelligent.",
  image:cobotCardImg ,

  pipeline: [
    "Human",
    "Sensing",
    "Perception",
    "AI",
    "Robot Action",
  ],

  example: {
    eyebrow: "OJAS Example",
    title: "AI-Assisted Collaborative Workstation",
    description:
      "Consider a manufacturing workstation where an operator and a collaborative robot work together. OJAS can develop a vision and AI layer that understands the operator's actions, identifies the workpiece, determines the next required operation and coordinates the robot's task.",
    detail:
      "The robot can adapt its behavior based on the work environment rather than simply following a fixed sequence.",
    image : cobotSubImg ,
  },

  provides: {
    eyebrow: "What OJAS Provides",
    description:
      "OJAS integrates AI, sensing, computer vision and robotics to develop collaborative workstations that support safer and more intelligent human-machine interaction.",
    stages: [
      "Collaborative robot integration",
      "AI-based perception",
      "Human-machine interaction",
      "Vision-guided collaboration",
      "Intelligent workstation development",
      "Safety-oriented sensing and monitoring",
    ],
  },

  cta: {
    title: "Build Smarter Human-Robot Collaboration.",
    description:
      "Combine human expertise with machine intelligence to create safer, more flexible and more adaptive collaborative workspaces.",
  },
},
};

export const getTechnology = (slug) => TECHNOLOGY_DETAILS[slug] || null;
export const TECHNOLOGY_SLUGS = Object.keys(TECHNOLOGY_DETAILS);
