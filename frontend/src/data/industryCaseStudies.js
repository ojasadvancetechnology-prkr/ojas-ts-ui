// Data-driven case studies for the Industry Group Overview pages.
// Keyed by the existing Industry group slug. Content is the approved OJAS
// case-study copy only — no invented customer names, metrics or claims.
//
// Each study carries `challenge` / `solution` (paragraphs), `impact` (bullet
// list) and `technologies` (the full "Technology Stack" from the source copy
// — distinct from the shorter `focus` tags shown on the card).

import semiconductorimg from "@/assets/Industries/discrete-manufacturing/ojas-semiconducter-card.webp";
import automotiveimg from "@/assets/Industries/discrete-manufacturing/ojas-automotive-card.webp";
import aerospaceimg from "@/assets/Industries/discrete-manufacturing/ojas-aerospace-card.webp";

import pmCs2 from "@/assets/Industries/process-manufacturing/ojas-pm-cs2.webp";
import pmCs3 from "@/assets/Industries/process-manufacturing/ojas-ps-cs3.webp";
import pmCs4 from "@/assets/Industries/process-manufacturing/ojas-ps-cs4.webp";

import scCs1 from "@/assets/Industries/smart-cities/ojas-sc-cs1.webp";
import scCs2 from "@/assets/Industries/smart-cities/ojas-sc-cs2.webp";
import scCs3 from "@/assets/Industries/smart-cities/ojas-sc-cs3.webp";
import scCs4 from "@/assets/Industries/smart-cities/ojas-sc-cs4.webp";


const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

export const INDUSTRY_CASE_STUDIES = {
  "discrete-manufacturing": {
    groupLabel: "Discrete Manufacturing",
    items: [
      {
        slug: "semiconductor-quality-inspection",
        number: "01",
        sector: "Electronics & Semiconductors",
        title: "AI-Powered Semiconductor Quality Inspection",
        focus: ["Computer Vision", "Edge AI", "Quality Analytics"],
        description:
          "OJAS implemented an Edge AI-powered vision inspection system to detect defects in real time, improve production quality and support higher-yield manufacturing.",
        image: semiconductorimg,
        challenge:
          "A high-volume electronics manufacturing line relied heavily on manual visual inspection to identify assembly and component defects. Variations in inspection accuracy and delayed detection made it difficult to maintain consistent quality and respond quickly to production issues.",
        solution:
          "OJAS implemented an Edge AI-powered vision inspection system capable of analyzing components and assemblies in real time. Computer vision models detect defects, classify anomalies and provide immediate feedback to the production process. The solution integrates vision systems with production data to create a continuous quality-monitoring loop.",
        impact: [
          "Faster and more consistent quality inspection",
          "Reduced dependency on manual inspection",
          "Earlier detection of production defects",
          "Improved traceability of quality events",
          "Real-time quality intelligence at the production line",
        ],
        technologies: ["Computer Vision", "Edge AI", "Industrial Automation", "Data Analytics"],
      },
      {
        slug: "intelligent-automotive-manufacturing",
        number: "02",
        sector: "Automotive",
        title: "Intelligent Automotive Manufacturing",
        focus: ["Robotics", "Vision AI", "Predictive Maintenance"],
        description:
          "AI-enabled manufacturing intelligence combining robotics, computer vision and production data to improve quality, automation and equipment reliability.",
        image: automotiveimg,
        challenge:
          "An automotive production environment required higher automation and improved visibility into production quality and equipment performance. Manual quality checks and reactive equipment maintenance created opportunities for production delays and inconsistent output.",
        solution:
          "OJAS developed an AI-enabled manufacturing intelligence layer integrating machine data, robotics and computer vision. Vision AI monitors critical manufacturing and assembly operations, while machine and production data are analyzed to identify anomalies and early indicators of equipment degradation.",
        impact: [
          "Improved production-line visibility",
          "Automated quality inspection",
          "Earlier identification of equipment abnormalities",
          "Reduced dependency on manual inspection",
          "Improved production consistency and equipment utilization",
        ],
        technologies: ["Robotics", "Computer Vision", "Edge AI", "Predictive Analytics", "Industrial IoT"],
      },
      {
        slug: "aerospace-component-traceability",
        number: "03",
        sector: "Aerospace & Defense",
        title: "Aerospace Component Traceability & Inspection",
        focus: ["AI Inspection", "Digital Traceability", "Data Analytics"],
        description:
          "Connected inspection and traceability combining AI-assisted vision inspection with production and component data for improved quality and traceability.",
        image: aerospaceimg,
        challenge:
          "Aerospace manufacturing requires extremely high levels of quality, traceability and process control. Managing inspection information across multiple production stages can become complex, particularly when component history, inspection results and process data are distributed across different systems.",
        solution:
          "OJAS created a connected inspection and traceability framework that brings together production data, inspection results and component information. AI-assisted vision inspection helps identify manufacturing anomalies, while digital traceability connects inspection results with individual components and production stages.",
        impact: [
          "Improved component-level traceability",
          "Faster identification of quality anomalies",
          "Centralized inspection intelligence",
          "Improved visibility across production stages",
          "Data-driven quality and compliance processes",
        ],
        technologies: ["Computer Vision", "AI Analytics", "Edge Computing", "Digital Traceability", "Industrial Data Integration"],
      },
    ],
  },

  "process-manufacturing": {
    groupLabel: "Process Manufacturing",
    items: [
      {
        slug: "process-quality-monitoring",
        number: "01",
        sector: "Chemicals",
        title: "AI-Powered Process Quality Monitoring",
        focus: ["Edge AI", "Process Analytics", "Anomaly Detection"],
        description:
          "AI-powered process intelligence continuously analyzes sensor and process data to identify abnormal conditions and improve production consistency.",
        image: U("1581092160607-ee22621dd758"),
        challenge:
          "A chemical processing facility relied on multiple process parameters and manual analysis to maintain consistent production quality. Identifying abnormal process conditions early was difficult, resulting in variability and increased operator intervention.",
        solution:
          "OJAS implemented an AI-powered process intelligence layer that continuously analyzes sensor and process data. Machine-learning models identify abnormal patterns and provide operators with early indications of process deviations.",
        impact: [
          "Earlier detection of process abnormalities",
          "Improved production consistency",
          "Reduced manual monitoring",
          "Better process visibility",
          "Faster operator response",
        ],
        technologies: ["Edge AI", "Industrial IoT", "Process Analytics", "Anomaly Detection"],
      },
      {
        slug: "predictive-maintenance-process-equipment",
        number: "02",
        sector: "Oil & Gas / Refining",
        title: "Predictive Maintenance for Process Equipment",
        focus: ["Industrial IoT", "Edge Analytics", "Predictive Maintenance"],
        description:
          "Equipment sensors and operational data are analyzed continuously to identify abnormal behavior and potential equipment degradation.",
        image: pmCs2,
        challenge:
          "Critical rotating equipment operated continuously under demanding conditions. Traditional preventive maintenance schedules could not always identify emerging equipment problems before failure.",
        solution:
          "OJAS connected equipment sensors and operational data to an edge-based predictive maintenance platform. Vibration, temperature, pressure and other equipment parameters are analyzed continuously to identify abnormal behavior and potential failure patterns.",
        impact: [
          "Early detection of equipment degradation",
          "Reduced unplanned downtime",
          "Improved maintenance planning",
          "Better asset utilization",
          "Increased operational reliability",
        ],
        technologies: ["Sensors", "Edge Computing", "AI", "Predictive Analytics", "IoT"],
      },
      {
        slug: "visual-quality-inspection",
        number: "03",
        sector: "Cement & Building Materials",
        title: "AI-Based Visual Quality Inspection",
        focus: ["Computer Vision", "Edge AI", "Quality Analytics"],
        description:
          "AI-powered computer vision analyzes production imagery in real time to identify defects and provide immediate quality feedback.",
        image: pmCs3,
        challenge:
          "Quality inspection across a high-volume production environment required continuous monitoring. Manual inspection made it difficult to detect every quality deviation consistently and in real time.",
        solution:
          "OJAS deployed AI-powered computer vision at critical inspection points. Edge AI models analyze images in real time to identify defects, classify abnormalities and provide immediate feedback to production teams.",
        impact: [
          "Automated quality inspection",
          "Faster defect detection",
          "Reduced manual inspection effort",
          "Improved production consistency",
          "Real-time quality intelligence",
        ],
        technologies: ["Computer Vision", "Edge AI", "Industrial Automation", "Analytics"],
      },
      {
        slug: "energy-intelligence-continuous-manufacturing",
        number: "04",
        sector: "Metals / Primary Manufacturing",
        title: "Energy Intelligence for Continuous Manufacturing",
        focus: ["Energy Analytics", "Edge AI", "Process Optimization"],
        description:
          "Real-time production, equipment and energy data are connected to identify consumption patterns, process inefficiencies and optimization opportunities.",
        image: pmCs4,
        challenge:
          "Energy-intensive production operations needed better visibility into energy consumption across equipment and process stages. Identifying inefficiencies manually was difficult because production and energy data were distributed across multiple systems.",
        solution:
          "OJAS created a real-time energy intelligence platform connecting production, equipment and energy data. Analytics identify consumption patterns, process inefficiencies and opportunities for optimization.",
        impact: [
          "Improved energy visibility",
          "Identification of energy-intensive processes",
          "Better operational decision-making",
          "Improved production-to-energy analysis",
          "Reduced energy inefficiencies",
        ],
        technologies: ["IoT", "Edge Analytics", "Data Analytics", "AI", "Industrial Automation"],
      },
    ],
  },

  "smart-cities": {
    groupLabel: "Smart Cities",
    items: [
      {
        slug: "smart-public-safety",
        number: "01",
        sector: "Smart Public Safety",
        title: "AI-Powered Smart Public Safety",
        focus: ["Computer Vision", "Edge AI", "Video Analytics"],
        description:
          "Edge AI-powered video analytics continuously analyzes camera feeds to identify predefined events and anomalies in real time.",
        image: scCs1,
        challenge:
          "Large public spaces generate enormous volumes of video data. Conventional surveillance requires continuous human monitoring, making it difficult to identify important events quickly.",
        solution:
          "OJAS deploys Edge AI-powered video analytics that continuously analyzes camera feeds and identifies predefined events or anomalies in real time. The system enables security teams to focus on events requiring attention rather than continuously monitoring every camera.",
        impact: [
          "Real-time event detection",
          "Reduced dependence on manual monitoring",
          "Faster incident response",
          "Intelligent surveillance",
          "Improved public safety visibility",
        ],
        technologies: ["Computer Vision", "Edge AI", "Video Analytics", "AI"],
      },
      {
        slug: "smart-water-network-monitoring",
        number: "02",
        sector: "Smart Water Management",
        title: "Smart Water Network Monitoring",
        focus: ["IoT", "Edge Analytics", "Predictive Intelligence"],
        description:
          "Distributed sensors and meters are connected through IoT and Edge Analytics to identify abnormal consumption, potential leaks and infrastructure anomalies.",
        image: scCs2,
        challenge:
          "Water distribution networks span large geographic areas and contain extensive infrastructure. Detecting leaks, abnormal consumption and infrastructure issues quickly can be difficult.",
        solution:
          "OJAS connects distributed sensors and meters through an IoT and Edge Analytics platform. Real-time data is analyzed to identify abnormal consumption patterns, potential leaks and infrastructure anomalies.",
        impact: [
          "Faster anomaly detection",
          "Improved network visibility",
          "Reduced water loss",
          "Better infrastructure monitoring",
          "Data-driven maintenance",
        ],
        technologies: ["IoT", "Edge Computing", "Analytics", "AI"],
      },
      {
        slug: "intelligent-traffic-mobility-analytics",
        number: "03",
        sector: "Smart Mobility & Transport",
        title: "Intelligent Traffic & Mobility Analytics",
        focus: ["Computer Vision", "Edge AI", "Mobility Analytics"],
        description:
          "AI-powered traffic and video analytics monitor vehicle movement, congestion and traffic conditions in real time.",
        image: scCs3,
        challenge:
          "Growing traffic volumes create congestion, safety issues and inefficient utilization of urban road infrastructure.",
        solution:
          "OJAS uses AI-powered traffic and video analytics to monitor vehicle movement, congestion patterns and traffic conditions in real time. Edge-based processing enables rapid analysis without requiring all video data to be transferred to a centralized platform.",
        impact: [
          "Real-time traffic visibility",
          "Improved congestion monitoring",
          "Better road utilization insights",
          "Faster identification of incidents",
          "Data-driven mobility planning",
        ],
        technologies: ["Computer Vision", "Edge AI", "Traffic Analytics", "IoT"],
      },
      {
        slug: "smart-building-intelligence",
        number: "04",
        sector: "Smart Infrastructure & Buildings",
        title: "Smart Building Intelligence",
        focus: ["IoT", "Edge AI", "Digital Twins", "Energy Analytics"],
        description:
          "Building systems and sensor networks are connected into an intelligent operations platform for energy, occupancy and equipment intelligence.",
        image: scCs4,
        challenge:
          "Large buildings contain multiple independent systems for HVAC, lighting, security, energy and occupancy. Lack of unified operational intelligence makes optimization difficult.",
        solution:
          "OJAS connects building systems and sensor networks into an intelligent building operations platform. Real-time occupancy, energy and equipment data are analyzed to optimize building performance and identify abnormal conditions.",
        impact: [
          "Improved building visibility",
          "Energy optimization",
          "Predictive maintenance",
          "Better occupancy utilization",
          "Enhanced operational efficiency",
        ],
        technologies: ["IoT", "Edge AI", "Digital Twins", "Building Automation", "Analytics"],
      },
    ],
  },
};

export const getCaseStudies = (groupSlug) => INDUSTRY_CASE_STUDIES[groupSlug] || null;

export const getCaseStudyBySlug = (slug) => {
  for (const [groupSlug, group] of Object.entries(INDUSTRY_CASE_STUDIES)) {
    const study = group.items.find((s) => s.slug === slug);
    if (study) return { study, groupSlug, groupLabel: group.groupLabel };
  }
  return null;
};
