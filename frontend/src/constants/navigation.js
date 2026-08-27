import aerospaceimg from "@/assets/Industries/discrete-manufacturing/ojas-aerospace-card.webp";
import automotiveimg from "@/assets/Industries/discrete-manufacturing/ojas-automotive-card.webp";
import cleanEnergyimg from "@/assets/Industries/discrete-manufacturing/ojas-cleanenergy-card.webp";
import consumerAppliancesimg from "@/assets/Industries/discrete-manufacturing/ojas-consumerapplns-card.webp";
import fabricationimg from "@/assets/Industries/discrete-manufacturing/ojas-fabrication-card.webp";
import industrialimg from "@/assets/Industries/discrete-manufacturing/ojas-industrial-card.webp";
import medicalimg from "@/assets/Industries/discrete-manufacturing/ojas-medical-card.webp";
import semiconductorimg from "@/assets/Industries/discrete-manufacturing/ojas-semiconducter-card.webp";
import shipbuildingimg from '@/assets/Industries/discrete-manufacturing/ojas-shipbuilding-card.webp';

import cpgCardImg from "@/assets/Industries/process-manufacturing/ojas-cpg-card.webp";
import chemicalCardImg from "@/assets/Industries/process-manufacturing/ojas-chemical-card.webp";
import oilCardImg from "@/assets/Industries/process-manufacturing/ojas-oil-card.webp";
import paperCardImg from "@/assets/Industries/process-manufacturing/ojas-paper-card.webp";
import pharmaCardImg from "@/assets/Industries/process-manufacturing/ojas-pharma-card.webp";
import plasticCardImg from "@/assets/Industries/process-manufacturing/ojas-plastic-card.webp";
import smeltCardImg from "@/assets/Industries/process-manufacturing/ojas-smelt-card.webp";
import solarCardImg from "@/assets/Industries/process-manufacturing/ojas-solar-card.webp";
import textileCardImg from "@/assets/Industries/process-manufacturing/ojas-texttile-card.webp";
import cementCardImg from "@/assets/Industries/process-manufacturing/ojas-cement-card.webp";
import agriCardImg from "@/assets/Industries/process-manufacturing/ojas-agri-card.webp";

import governCardImg from "@/assets/Industries/smart-cities/ojas-govern-card.webp";
import smbuildCardImg from "@/assets/Industries/smart-cities/ojas-smbuild-card.webp";
import smeduCardImg from "@/assets/Industries/smart-cities/ojas-smedu-card.webp";
import smenergyCardImg from "@/assets/Industries/smart-cities/ojas-smenergy-card.webp";
import smretailCardImg from "@/assets/Industries/smart-cities/ojas-smretail-card.webp";
import smtransCardImg from "@/assets/Industries/smart-cities/ojas-smtrans-card.webp";
import smwasteCardImg from "@/assets/Industries/smart-cities/ojas-smwaste-card.webp";
import surveillanceCardImg from "@/assets/Industries/smart-cities/ojas-surveillance-card.webp";
import smwaterHeroImg from "@/assets/Industries/smart-cities/ojas-smwater-hero.webp";


import autoCardImg from "@/assets/Industries/tech-lisc/ojas-auto-card.webp";
import iotCardImg from "@/assets/Industries/tech-lisc/ojas-iot-card.webp";
import kepwareCardImg from "@/assets/Industries/tech-lisc/ojas-kepware-card.webp";
import litmusCardImg from "@/assets/Industries/tech-lisc/ojas-litmus-card.webp";
import mvidiaCardImg from "@/assets/Industries/tech-lisc/ojas-nvidia-card.webp";
import techindustryCardImg from "@/assets/Industries/tech-lisc/ojas-techindustry-card.webp";

import autosysCardImg from "@/assets/technologies/physical-ai/ojas-autosys-card.webp";
import cobotCardImg from "@/assets/technologies/physical-ai/ojas-colbot-card.webp";
import embodiCardImg from "@/assets/technologies/physical-ai/ojas-embodai-card.webp";
import intelmacCardImg from "@/assets/technologies/physical-ai/ojas-intelmac-card.webp";
import roboticCardImg from "@/assets/technologies/physical-ai/ojas-robotic-card.webp";

import analyCardImg from "@/assets/technologies/ondevice-ai/ojas-analy-card.webp";
import compCardImg from "@/assets/technologies/ondevice-ai/ojas-comp-card.webp";
import edgecompCardImg from "@/assets/technologies/ondevice-ai/ojas-edgecomp-card.webp";
import edgeintelCardImg from "@/assets/technologies/ondevice-ai/ojas-edgeintel-card.webp";
import realCardImg from "@/assets/technologies/ondevice-ai/ojas-real-card.webp";

import aisemCardImg from "@/assets/technologies/semicon-engineering/ojas-aisem-card.webp";
import devcharCardImg from "@/assets/technologies/semicon-engineering/ojas-devchar-card.webp";
import testCardImg from "@/assets/technologies/semicon-engineering/ojas-test-card.webp";
import validCardImg from "@/assets/technologies/semicon-engineering/ojas-valid-card.webp";
import yieldCardImg from "@/assets/technologies/semicon-engineering/ojas-yield-card.webp";


import hmiCardImg from "@/assets/technologies/industrial-automation/ojas-hmi-card.webp";
import indusCardImg from "@/assets/technologies/industrial-automation/ojas-indus-card.webp";
import mesCardImg from "@/assets/technologies/industrial-automation/ojas-mes-card.webp";
import plcCardImg from "@/assets/technologies/industrial-automation/ojas-plc-card.webp";
import sensCardImg from "@/assets/technologies/industrial-automation/ojas-sens-card.webp";
import visbotCardImg from "@/assets/technologies/industrial-automation/ojas-visbot-card.webp";

import anomalyCardImg from "@/assets/technologies/ai-powered/ojas-anamoly-card.webp";
import dataanlsCardImg from "@/assets/technologies/ai-powered/ojas-dataanls-card.webp";
import genaiCardImg from "@/assets/technologies/ai-powered/ojas-genai-card.webp";
import predCardImg from "@/assets/technologies/ai-powered/ojas-pred-card.webp";
import textCardImg from "@/assets/technologies/ai-powered/ojas-text-card.webp";
import twinCardImg from "@/assets/technologies/ai-powered/ojas-twin-card.webp";
import visCardImg from "@/assets/technologies/ai-powered/ojas-vis-card.webp";


// Data-driven navigation taxonomy for OJAS.
// Groups are UI-only inside the mega-dropdown accordion.
// Leaves live at `/industries/{group}/{slug}` and `/technologies/{group}/{slug}`
// and are rendered dynamically via the reusable page template.

// Curated pool of verified Unsplash images, keyed by theme.
const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;
const IMG = {
  automotive: automotiveimg,
  aerospace:  aerospaceimg,
  industry:   industrialimg,
  semiconductor:    semiconductorimg,
  applnces:  consumerAppliancesimg,
  medical:        medicalimg,
  fabricimg:   fabricationimg,
  shipbuilding:  shipbuildingimg,
  energy:      cleanEnergyimg,

  cpg:          cpgCardImg,
  oil:          oilCardImg,
  paper:        paperCardImg,
  pharma:       pharmaCardImg,
  plastic:      plasticCardImg,
  smelt:        smeltCardImg,
  solar:        solarCardImg,
  textile:      textileCardImg,
  cement:       cementCardImg,
  agri:         agriCardImg,
  chemical:     chemicalCardImg,

  govern:      governCardImg, 
  smbuild:      smbuildCardImg,
  smedu:        smeduCardImg,
  smenergy:     smenergyCardImg,
  smretail:     smretailCardImg,
  smtrans:      smtransCardImg,
  smwaste:      smwasteCardImg,
  surveillance: surveillanceCardImg,
  smwater:      smwaterHeroImg,

  auto:         autoCardImg,
  iot:          iotCardImg,
  kepware:      kepwareCardImg,
  litmus:       litmusCardImg,
  mvidia:       mvidiaCardImg,
  techindustry: techindustryCardImg,

  autosys:      autosysCardImg,
  cobot:        cobotCardImg,
  embodi:       embodiCardImg,
  intelmac:     intelmacCardImg,
  robotic:      roboticCardImg,

  analy:        analyCardImg,
  comp:         compCardImg,
  edgecomp:     edgecompCardImg,
  edgeintel:    edgeintelCardImg,
  real:         realCardImg,

  aisem:        aisemCardImg,
  devchar:      devcharCardImg,
  test:         testCardImg,
  valid:        validCardImg,
  yield:        yieldCardImg,

  hmi:          hmiCardImg,
  indus:        indusCardImg,
  mes:          mesCardImg,
  plc:          plcCardImg,
  sens:         sensCardImg,
  visbot:       visbotCardImg,

  anomaly:      anomalyCardImg,
  dataanls:     dataanlsCardImg,
  genai:        genaiCardImg,
  pred:         predCardImg,
  text:         textCardImg,
  twin:         twinCardImg,
  vis:          visCardImg,

  humanoid:    U("1535378917042-10a22c95931a"),
  humanoidF:   U("1620712943543-bcc4688e7485"),
};

// Short helper to keep the data table readable.
const it = (label, slug, tag, description, img) => ({ label, slug, tag, description, image: IMG[img] });

export const INDUSTRIES_NAV = {
  overview: { label: "Products", path: "/industries" },
  section: "Industries",
  groups: [
    {
      label: "Discrete Manufacturing",
      slug: "discrete-manufacturing",
      comment: "Technology Platforms. Engineering Expertise. One Intelligent Ecosystem.",
      tagline: "Discrete manufacturing transforms raw materials, components and assemblies into finished products through distinct, repeatable production processes.OJAS combines AI, Embodied AI, On-device AI, Industrial Automation, Robotics and advanced analytics to improve production efficiency, product quality, equipment reliability and manufacturing intelligence.From electronics and semiconductors to automotive, aerospace, medical devices and heavy machinery, we help manufacturers build connected, intelligent and future-ready factories.",
      items: [
        it("Automotive", "automotive", "Connected Vehicles", "AI systems for connected vehicles, EV manufacturing and autonomous mobility programs.", "automotive"),
        it("Aerospace & Defense", "aerospace-defense", "Precision Systems", "Safety-critical AI, avionics and autonomy for aerospace and defense platforms.", "aerospace"),
        it("Industrial Equipment / Heavy Machinery", "industrial-equipment", "Heavy Machinery", "Predictive intelligence for turbines, cranes, presses and heavy equipment fleets.", "industry"),
        it("Electronics & Semiconductors", "electronics-semiconductors", "Precision Electronics", "AI-powered inspection and yield analytics across electronics manufacturing lines.", "semiconductor"),
        it("Consumer Durables / Appliances", "consumer-durables", "Appliance Lines", "High-volume assembly, quality and defect intelligence for consumer durables.", "applnces"),
        it("Medical Devices", "medical-devices", "Regulated Manufacturing", "Vision, traceability and validation systems for regulated medical device production.", "medical"),
        it("Fabricated Metal / Components", "fabricated-metal", "Metal Forming", "Adaptive control and quality AI for stamping, welding and precision metalwork.", "fabricimg"),
        it("Shipbuilding & Rail", "shipbuilding-rail", "Large-Scale Assembly", "Autonomy, safety and inspection for shipyards and rail manufacturing sites.", "shipbuilding"),
        it("Clean Energy Hardware", "clean-energy-hardware", "Renewables Manufacturing", "Manufacturing intelligence for solar, wind, battery and clean-tech hardware.", "energy"),
      ],
    },
    {
      label: "Process Manufacturing",
      slug: "process-manufacturing",
      comment: "Intelligence for Continuous and Complex Operations",
      tagline: "Process manufacturing transforms raw materials into products through continuous, batch, or highly controlled production processes where quality, safety, energy efficiency and operational reliability are critical.OJAS combines AI, Edge Intelligence, Industrial Automation, IoT and advanced analytics to optimize processes, improve asset performance, enhance quality and reduce operational inefficiencies.From chemicals and pharmaceuticals to energy, metals and consumer products, we help process industries build connected, intelligent and resilient operations.",
      items: [
        it("Pharmaceuticals & Nutraceuticals", "pharmaceuticals-nutraceuticals", "Regulated Batch", "Vision, traceability and process AI for pharma and nutraceutical production.", "pharma"),
        it("Chemicals", "chemicals", "Process Chemistry", "Real-time analytics and control intelligence for chemical process operations.", "chemical"),
        it("Oil & Gas / Refining", "oil-gas-refining", "Downstream Ops", "Predictive maintenance, safety and asset intelligence for refineries and gas plants.", "oil"),
        it("Consumer Packaged Goods", "consumer-packaged-goods", "High-Speed Lines", "Line efficiency, quality and packaging analytics for CPG manufacturers.", "cpg"),
        it("Pulp & Paper", "pulp-paper", "Continuous Process", "Yield, quality and reliability intelligence for continuous pulp and paper mills.", "paper"),
        it("Textiles – Fiber & Dyeing", "textiles-fiber-dyeing", "Fiber & Color", "AI for fiber quality, dye consistency and finishing across textile operations.", "textile"),
        it("Plastics & Polymers", "plastics-polymers", "Extrusion & Molding", "Precision control and defect detection for extrusion, molding and polymer lines.", "plastic"),
        it("Metals – Primary", "metals-primary", "Primary Metals", "Real-time analytics for smelters, rolling mills and primary metals plants.", "smelt"),
        it("Cement & Building Materials", "cement-building-materials", "Building Materials", "Kiln, mill and quality intelligence for cement and building materials producers.", "cement"),
        it("Energy & Utilities", "energy-utilities", "Grid & Assets", "Substations, solar arrays and battery assets on one telemetry plane.", "solar"),
        it("Agriculture Inputs", "agriculture-inputs", "AgriTech", "Precision AI for fertilizer, seed and agri-input production and quality.", "agri"),
      ],
    },
    {
      label: "Smart Cities",
      slug: "smart-cities",
      comment: "Engineering Intelligent, Connected and Resilient Cities",
      tagline: "Cities are becoming increasingly connected, data-driven and dependent on intelligent infrastructure. OJAS brings together AI, Edge Computing, Computer Vision, IoT, Robotics and real-time analytics to help cities improve services, safety, sustainability and quality of life. From intelligent infrastructure and utilities to mobility, healthcare, education and public safety, OJAS enables cities to turn real-time data into actionable intelligence.",
      items: [
        it("Smart Governance & Citizen Services", "smart-governance-citizen-services", "Governance", "AI-powered citizen services, workflows and civic operations for cities.", "govern"),
        it("Smart Energy & Utilities", "smart-energy-utilities", "Energy Grids", "Real-time grid, utility and consumption intelligence for city networks.", "smenergy"),
        it("Smart Water Management", "smart-water-management", "Water Systems", "Leak detection, quality analytics and asset intelligence for water networks.", "smbuild"),
        it("Smart Waste Management", "smart-waste-management", "Waste Ops", "Route, bin and processing analytics for smarter urban waste management.", "smwaste"),
        it("Smart Mobility & Transport", "smart-mobility-transport", "Urban Mobility", "Traffic, transit and autonomous mobility intelligence for connected cities.", "automotive"),
        it("Smart Public Safety", "smart-public-safety", "Public Safety", "Vision and analytics for surveillance, emergency response and public safety.", "surveillance"),
        it("Smart Healthcare", "smart-healthcare", "Health Systems", "Connected healthcare, telemetry and clinical operations intelligence.", "medical"),
        it("Smart Education", "smart-education", "EdTech", "AI, analytics and connected infrastructure for modern educational campuses.", "smedu"),
        it("Smart Infrastructure & Buildings", "smart-infrastructure-buildings", "Built Environment", "Building automation, energy and occupancy intelligence for smart infrastructure.", "smbuild"),
        it("Retail & Tourism", "retail-tourism", "Retail & Hospitality", "Vision and analytics for smart retail, hospitality and tourism experiences.", "smretail"),
      ],
    },
    {
      label: "Technology & License Solutions",
      slug: "technology-license-solutions",
      comment: "Technology Platforms. Engineering Expertise. One Intelligent Ecosystem.",
      tagline: "OJAS brings together leading technology platforms with deep engineering expertise to help organizations accelerate the adoption of AI, Edge Computing, Industrial IoT and Automation. From edge AI hardware and industrial connectivity to IoT and automation platforms, OJAS helps customers select, integrate, deploy and operationalize the right technologies for their business.",
      items: [
        it("NVIDIA Jetson", "nvidia-jetson", "Edge AI Hardware", "Deployment-grade solutions built on the NVIDIA Jetson edge AI platform.", "mvidia"),
        it("Kepware", "kepware", "Industrial Connectivity", "OPC-UA connectivity solutions powered by PTC Kepware for industrial data.", "kepware"),
        it("Litmus", "litmus", "Industrial DataOps", "Real-time industrial data platform integrations with Litmus Edge.", "litmus"),
        it("Industrial Edge Platforms", "industrial-edge-platforms", "Edge Platforms", "Certified deployments on Siemens, Advantech and other edge platforms.", "semiconductor"),
        it("IoT Platforms", "iot-platforms", "IoT Stack", "Integrations with leading IoT platforms for scalable telemetry and control.", "iot"),
        it("Automation Software", "automation-software", "SCADA & MES", "Partnerships with automation software vendors across SCADA and MES.", "techindustry"),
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
        it("Embodied AI (Physical AI)", "embodied-ai", "Physical AI", "Foundational models that perceive, reason and act in physical environments.", "embodi"),
        it("Robotics AI", "robotics-ai", "Robotics Stack", "AI for motion planning, manipulation and multi-robot coordination.", "robotic"),
        it("Autonomous Systems", "autonomous-systems", "Autonomy", "End-to-end autonomy stacks for mobile, aerial and industrial machines.", "autosys"),
        it("Intelligent Machines", "intelligent-machines", "Machine Intelligence", "AI that turns industrial machines into self-optimising, aware systems.", "intelmac"),
        it("Collaborative Robotics", "collaborative-robotics", "Cobots", "Safe, adaptive cobots for shared human-robot workspaces.", "cobot"),
      ],
    },
    { 
      label: "On-device AI (Edge AI)",
      slug: "on-device-ai-edge-ai",
      tagline: "Bringing intelligence closer to sensors, machines and people.",
      items: [
        it("Edge Computing", "edge-computing", "Edge Infrastructure", "Deterministic compute at the edge for latency-sensitive workloads.", "edgecomp"),
        it("Edge Intelligence", "edge-intelligence", "Edge AI", "AI models trained and deployed directly on edge devices.", "edgeintel"),
        it("Real-Time AI", "real-time-ai", "Real-Time Systems", "Sub-second AI pipelines for real-world control and inspection.", "real"),
        it("Computer Vision", "computer-vision", "Vision AI", "Production-grade vision systems for detection, inspection and analytics.", "comp"),
        it("Edge Analytics", "edge-analytics", "Edge Analytics", "Analytics that run where the data is created — fast, private, resilient.", "analy"),
      ],
    },
    { 
      label: "Industrial Automation",
      slug: "industrial-automation",
      tagline: "The proven backbone of modern factories — modernised with AI on top.",
      items: [
        it("MES", "mes", "Manufacturing Execution", "MES solutions that connect the shopfloor to enterprise operations.", "indus"),
        it("SCADA", "scada", "Supervisory Control", "Modern SCADA for real-time visibility and control across sites.", "medical"),
        it("PLC", "plc", "Control Logic", "PLC engineering and integration for reliable industrial control.", "plc"),
        it("Sensors & Instrumentation", "sensors-instrumentation", "Sensing Layer", "Industrial sensors, transducers and instrumentation for reliable data.", "sens"),
        it("DCS", "dcs", "Distributed Control", "DCS engineering for process industries with continuous control needs.", "applnces"),
        it("HMI", "hmi", "Operator Interfaces", "Modern HMIs that make complex plants operable and intuitive.", "hmi"),
        it("Industrial Networking", "industrial-networking", "OT Networks", "Deterministic, secure industrial networking for the OT layer.", "indus"),
        it("Robotics & Motion Control", "robotics-motion-control", "Motion Systems", "Robotics and motion control integrations across industrial cells.", "visbot"),
      ],
    },
    {  
      label: "AI-Powered Shopfloor",
      slug: "ai-powered-shopfloor",
      tagline: "Every layer of shopfloor intelligence — vision, data, prediction and generative AI.",
      items: [
        it("Vision Analytics", "vision-analytics", "Live Vision", "Real-time vision analytics for defect, safety and process detection.", "vis"),
        it("Data Analytics", "data-analytics", "Operational Data", "Turning shopfloor data streams into decisions teams can act on.", "dataanls"),
        it("Text Analytics", "text-analytics", "Text Intelligence", "AI over reports, logs and operator notes to surface hidden insight.", "text"),
        it("Predictive Analytics", "predictive-analytics", "Prediction", "Predict failures, demand and shifts before they hit the plant.", "pred"),
        it("Anomaly Detection", "anomaly-detection", "Anomalies", "Continuous anomaly detection across sensors, images and processes.", "anomaly"),
        it("Digital Twins", "digital-twins", "Twin Simulation", "High-fidelity digital twins for planning, training and optimisation.", "twin"),
        it("Generative AI", "generative-ai", "Generative Systems", "Generative AI for industrial workflows, engineering and operations.", "genai"),
      ],
    },
    {  
      label: "Semiconductor Engineering",
      slug: "semiconductor-engineering",
      tagline: "AI-native engineering across the semiconductor design and manufacturing lifecycle.",
      items: [
        it("Semiconductor Design", "semiconductor-design", "IC Design", "AI-assisted design and verification for advanced semiconductor products.", "semiconductor"),
        it("Test Engineering", "test-engineering", "Silicon Test", "Automated test engineering for silicon validation and characterization.", "test"),
        it("Device Characterization", "device-characterization", "Characterization", "Precise characterization of devices under real-world operating conditions.", "devchar"),
        it("Validation & Verification", "validation-verification", "V&V", "AI accelerated validation and verification for complex silicon designs.", "valid"),
        it("Yield Analytics", "yield-analytics", "Yield & Reliability", "Yield analytics and reliability intelligence across fabs and lines.", "yield"),
        it("AI for Semiconductor Engineering", "ai-semiconductor-engineering", "AI-Native EDA", "AI-native tooling for the next generation of semiconductor engineering.", "aisem"),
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

// Single source of truth for the "Subject / Interest" options shown on every
// enquiry form (the Contact page and the Talk to OJAS dialog) — derived from
// the real Industries/Technologies taxonomy so the two never drift apart.
export const ENQUIRY_INTEREST_OPTIONS = [
  ...INDUSTRIES_NAV.groups.map((group) => group.label),
  ...TECHNOLOGIES_NAV.groups.map((group) => group.label),
];
