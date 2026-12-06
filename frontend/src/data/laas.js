import { IMAGES as I } from "@/data/imageLibrary";
import laasLabImage from "@/assets/ojas-laas-lab.webp";

// LaaS – Lab as a Service (Semiconductors).
// Content describes the service model and technical scope. It contains no customer
// names, statistics or performance claims. Replace/extend images by importing new
// .webp files in data/imageLibrary.js.

export const LAAS_PATH = "/industries/discrete-manufacturing/electronics-semiconductors/laas";
export const SEMICONDUCTORS_PATH = "/industries/discrete-manufacturing/electronics-semiconductors";

export const LAAS_HERO = {
  eyebrow: "Semiconductors · Lab as a Service",
  title: "LaaS – Lab as a Service",
  headline: "Semiconductor laboratory capability, on demand and accessible from anywhere.",
  description:
    "Lab as a Service gives semiconductor, electronics and embedded teams access to professionally equipped, remotely operable laboratories for prototyping, testing and validation, without the capital cost and lead time of building their own.",
  image: I.devcharSub,
};

export const LAAS_INTRO = {
  heading: "What is Lab as a Service?",
  body: [
    "Lab as a Service (LaaS) is a model in which laboratory infrastructure — instruments, test benches, development boards, probe stations and the engineering support to run them — is provided as a managed, pay-for-use service instead of being purchased and maintained by each team.",
    "Engineers book the capability they need, run experiments on site or remotely through a secure, cloud-connected interface, and receive measured data and analysis. Equipment upkeep, calibration, scheduling and safety are handled by the lab operator.",
  ],
  image: laasLabImage,
};

export const LAAS_STEPS = [
  { icon: "ClipboardList", title: "Define", description: "Describe the device, test objectives and required instruments, interfaces and conditions." },
  { icon: "CalendarCheck", title: "Book", description: "Reserve lab time, benches and equipment through flexible, usage-based scheduling." },
  { icon: "Wifi", title: "Connect", description: "Access instruments and boards through a secure remote interface or work on site with lab engineers." },
  { icon: "Activity", title: "Run & Monitor", description: "Execute automated or manual test runs while equipment status and measurements are monitored live." },
  { icon: "BarChart3", title: "Analyse", description: "Receive structured results, logs and AI-assisted analysis to guide the next design iteration." },
];

export const LAAS_SERVICES = [
  {
    slug: "semiconductor-rd-labs",
    icon: "FlaskConical",
    title: "Semiconductor R&D Laboratories",
    image: I.devcharSub,
    summary: "Shared research laboratories for exploring new devices, processes and architectures.",
    details:
      "Access to engineered laboratory space and measurement capability for research teams that need to experiment quickly without building a facility. Projects can run from early feasibility work through characterisation of prototype devices.",
    features: ["Controlled laboratory environments", "Instrumented research benches", "Experiment planning and data capture", "Engineer support on request"],
    applications: ["Early-stage device research", "Process and material exploration", "University and start-up R&D programmes"],
    benefits: ["No facility build-out", "Faster start to experimentation", "Predictable usage-based cost"],
  },
  {
    slug: "testing-validation",
    icon: "ShieldCheck",
    title: "Semiconductor Testing & Validation",
    image: I.validSub,
    summary: "Structured test and validation facilities for devices, boards and systems.",
    details:
      "Repeatable test and validation workflows covering functional, electrical and environmental checks, with documented procedures and traceable results so teams can confirm that a design meets its specification.",
    features: ["Documented test procedures", "Functional and electrical test setups", "Traceable measurement records", "Pass/fail and margin reporting"],
    applications: ["Pre-production design validation", "Specification compliance checks", "Regression testing across revisions"],
    benefits: ["Repeatable results", "Shorter validation cycles", "Audit-ready records"],
  },
  {
    slug: "hardware-prototyping",
    icon: "CircuitBoard",
    title: "Hardware Prototyping & Development",
    image: I.semiHero,
    summary: "Bench resources for building, bringing up and iterating hardware prototypes.",
    details:
      "Prototyping stations equipped for assembly, rework, bring-up and debug of printed circuit boards and electronic modules, helping teams move from schematic to working hardware.",
    features: ["Board bring-up and debug stations", "Rework and assembly tooling", "Power supplies, scopes and analysers", "Prototype iteration support"],
    applications: ["First-article board bring-up", "Proof-of-concept builds", "Hardware debug and fault isolation"],
    benefits: ["Quicker prototype turns", "Access to full instrument sets", "Lower upfront equipment spend"],
  },
  {
    slug: "electronic-design-verification",
    icon: "Cpu",
    title: "Electronic Design & Verification",
    image: I.semdesSub,
    summary: "Design workstations and verification flows for electronic and chip designs.",
    details:
      "Engineering workstations and verification environments for design entry, simulation and checking, paired with hardware-in-the-loop measurements to compare modelled and real behaviour.",
    features: ["Design and simulation workstations", "Pre- and post-silicon verification flows", "Hardware-in-the-loop correlation", "Design review support"],
    applications: ["Schematic and layout verification", "Simulation-to-measurement correlation", "Design sign-off preparation"],
    benefits: ["Fewer respins", "Earlier defect discovery", "Shared tool environments"],
  },
  {
    slug: "embedded-systems-testing",
    icon: "Radio",
    title: "Embedded Systems Testing",
    image: I.realSub,
    summary: "Test rigs for firmware, drivers and embedded hardware running under real conditions.",
    details:
      "Test environments in which embedded firmware and hardware are exercised with real peripherals, sensors and interfaces, with automated stimulus and logging for firmware validation and integration testing.",
    features: ["Hardware-in-the-loop rigs", "Interface and protocol testing (UART, SPI, I2C, CAN, Ethernet)", "Automated stimulus and logging", "Firmware regression suites"],
    applications: ["Firmware validation", "Driver and peripheral integration", "Embedded product release testing"],
    benefits: ["Realistic test conditions", "Automated regression coverage", "Reduced field issues"],
  },
  {
    slug: "fpga-soc-development",
    icon: "Layers",
    title: "FPGA & SoC Development and Testing",
    image: I.validSub,
    summary: "Boards, tools and instrumentation for FPGA and SoC design, bring-up and test.",
    details:
      "Development boards, programming and debug tooling and logic analysis equipment for implementing, validating and debugging FPGA and system-on-chip designs, including remote board access.",
    features: ["FPGA and SoC evaluation boards", "Programming and debug tooling", "Logic and protocol analysis", "Remote board access and reset"],
    applications: ["FPGA prototyping of IP", "SoC bring-up and software enablement", "Hardware/software co-validation"],
    benefits: ["No board procurement", "Remote debug access", "Faster design iterations"],
  },
  {
    slug: "ic-testing-validation",
    icon: "ScanSearch",
    title: "IC Testing & Validation",
    image: I.testSub,
    summary: "Characterisation, functional test and validation of integrated circuits.",
    details:
      "Bench and automated test capability for integrated circuits, covering electrical characterisation, functional checks and validation across operating conditions to understand device behaviour and margins.",
    features: ["Electrical characterisation", "Functional pattern and vector testing", "Operating-condition sweeps", "Probe and socketed device testing"],
    applications: ["Device characterisation", "First-silicon validation", "Reliability and margin analysis"],
    benefits: ["Deeper device insight", "Access to specialised instruments", "Consistent measurement methods"],
  },
  {
    slug: "remote-lab-access",
    icon: "MonitorSmartphone",
    title: "Remote Laboratory Access",
    image: I.autoSub,
    summary: "Operate instruments and boards securely from your own desk, anywhere.",
    details:
      "Secure remote sessions let distributed teams drive instruments, flash and debug boards and capture data without travelling to the lab, with access control and session logging.",
    features: ["Authenticated, role-based access", "Remote instrument and board control", "Live video and measurement views", "Session recording and logs"],
    applications: ["Distributed engineering teams", "Cross-time-zone debugging", "Remote training and demonstrations"],
    benefits: ["Work from anywhere", "No travel or shipping delays", "Better utilisation of shared equipment"],
  },
  {
    slug: "cloud-connected-lab",
    icon: "Cloud",
    title: "Cloud-Connected Laboratory Infrastructure",
    image: I.iotCard,
    summary: "Lab instruments and benches connected to a secure cloud platform.",
    details:
      "Instruments and test stations are connected through edge gateways to a cloud platform for scheduling, data storage, sharing and integration with customers' own engineering and analytics tools.",
    features: ["Edge gateways on lab equipment", "Centralised scheduling and data storage", "APIs for tool integration", "Secure data sharing"],
    applications: ["Centralised test data management", "Multi-site lab operations", "Integration with CI and analytics pipelines"],
    benefits: ["One place for all results", "Easy collaboration", "Scalable capacity"],
  },
  {
    slug: "monitoring-lab-automation",
    icon: "Gauge",
    title: "Equipment Monitoring & Laboratory Automation",
    image: I.mesSub,
    summary: "Live equipment status, scheduling and automated test execution.",
    details:
      "Monitoring of instrument status, environmental conditions and usage, combined with scripted and automated test sequences that run unattended and report results automatically.",
    features: ["Real-time equipment status dashboards", "Usage and utilisation tracking", "Automated test sequencing", "Alerts and maintenance scheduling"],
    applications: ["Unattended overnight test runs", "Instrument health tracking", "Lab capacity planning"],
    benefits: ["Higher equipment uptime", "Less manual effort", "Better lab utilisation"],
  },
  {
    slug: "ai-testing-analytics",
    icon: "BrainCircuit",
    title: "AI-Based Testing & Analytics",
    image: I.analySub,
    summary: "Machine-learning analysis of test data to find patterns, anomalies and insights.",
    details:
      "Analytics applied to measurement and test data to detect anomalies, group failure signatures, highlight correlations between conditions and results, and suggest where further testing is most valuable.",
    features: ["Anomaly and outlier detection", "Failure pattern clustering", "Correlation across test conditions", "Automated reporting"],
    applications: ["Yield and failure analysis", "Test coverage optimisation", "Early detection of design weaknesses"],
    benefits: ["Faster root-cause insight", "Smarter test planning", "Less manual data review"],
  },
  {
    slug: "rd-support",
    icon: "Users",
    title: "Research & Development Support",
    image: I.aisemSub,
    summary: "Engineering expertise to plan experiments, run tests and interpret results.",
    details:
      "Experienced engineers support teams with experiment design, test development, instrument set-up and interpretation of results, from short engagements to continuing programmes.",
    features: ["Test plan and method development", "Hands-on lab engineering support", "Results review and reporting", "Technology and tool guidance"],
    applications: ["Teams without in-house lab staff", "Overflow capacity for peak projects", "Specialist measurement challenges"],
    benefits: ["Access to expertise on demand", "Higher research productivity", "Flexible engagement models"],
  },
];

export const LAAS_FOCUS_TOPICS = [
  "Semiconductor R&D laboratories",
  "Testing & validation facilities",
  "Hardware prototyping",
  "Electronic design & verification",
  "Embedded systems testing",
  "FPGA & SoC development",
  "IC testing & validation",
  "Remote lab access",
];

export const LAAS_BENEFITS = [
  { icon: "Wallet", title: "Reduced infrastructure investment", description: "Use professional-grade instruments and benches without the capital expense of buying, housing and maintaining them." },
  { icon: "Globe", title: "Remote accessibility", description: "Teams in any location can operate equipment and review results securely through the cloud-connected interface." },
  { icon: "SlidersHorizontal", title: "Flexible laboratory usage", description: "Scale usage up or down by project, from a few hours of bench time to continuing programmes." },
  { icon: "Zap", title: "Faster testing", description: "Automation, ready-to-use set-ups and shared tooling shorten the path from prototype to validated results." },
  { icon: "TrendingUp", title: "Improved research productivity", description: "Engineers spend time on design and analysis instead of equipment procurement, calibration and upkeep." },
  { icon: "Lock", title: "Managed security and safety", description: "Access control, session logging and lab safety procedures are handled by the operator." },
];

export const LAAS_GALLERY = [
  { image: I.devcharSub, caption: "Engineer working in a cleanroom laboratory" },
  { image: I.testSub, caption: "Electronic test bench and measurement" },
  { image: I.semdesSub, caption: "Chip design and verification workstation" },
  { image: I.aisemSub, caption: "Probe station for device testing" },
  { image: I.yieldSub, caption: "Inspection and yield analysis" },
  { image: I.autoSub, caption: "Remote laboratory monitoring" },
];

export const LAAS_NOTE =
  "Facility locations, equipment lists, pricing and service-level details are shared during scoping.";
