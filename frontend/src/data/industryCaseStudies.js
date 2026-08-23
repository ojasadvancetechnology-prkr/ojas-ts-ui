// Data-driven case studies for the Industry Group Overview pages.
// Keyed by the existing Industry group slug. Content is the approved OJAS
// case-study copy only — no invented customer names, metrics or claims.
//
// Each study carries an optional `sections` array (e.g. Challenge / Solution /
// Business Impact). It is intentionally empty for now because that longer copy
// is not yet available; the detail page falls back to the approved description.
// Populate `sections` later to enrich the detail page — no code changes needed.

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
        image: U("1591405351990-4726e331f141"),
        sections: [],
      },
      {
        slug: "intelligent-automotive-manufacturing",
        number: "02",
        sector: "Automotive",
        title: "Intelligent Automotive Manufacturing",
        focus: ["Robotics", "Vision AI", "Predictive Maintenance"],
        description:
          "AI-enabled manufacturing intelligence combining robotics, computer vision and production data to improve quality, automation and equipment reliability.",
        image: U("1606206873764-fd15e242df52"),
        sections: [],
      },
      {
        slug: "aerospace-component-traceability",
        number: "03",
        sector: "Aerospace & Defense",
        title: "Aerospace Component Traceability & Inspection",
        focus: ["AI Inspection", "Digital Traceability", "Data Analytics"],
        description:
          "Connected inspection and traceability combining AI-assisted vision inspection with production and component data for improved quality and traceability.",
        image: U("1518770660439-4636190af475"),
        sections: [],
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
        sections: [],
      },
      {
        slug: "predictive-maintenance-process-equipment",
        number: "02",
        sector: "Oil & Gas / Refining",
        title: "Predictive Maintenance for Process Equipment",
        focus: ["Industrial IoT", "Edge Analytics", "Predictive Maintenance"],
        description:
          "Equipment sensors and operational data are analyzed continuously to identify abnormal behavior and potential equipment degradation.",
        image: U("1509391366360-2e959784a276"),
        sections: [],
      },
      {
        slug: "visual-quality-inspection",
        number: "03",
        sector: "Cement & Building Materials",
        title: "AI-Based Visual Quality Inspection",
        focus: ["Computer Vision", "Edge AI", "Quality Analytics"],
        description:
          "AI-powered computer vision analyzes production imagery in real time to identify defects and provide immediate quality feedback.",
        image: U("1581092160562-40aa08e78837"),
        sections: [],
      },
      {
        slug: "energy-intelligence-continuous-manufacturing",
        number: "04",
        sector: "Metals / Primary Manufacturing",
        title: "Energy Intelligence for Continuous Manufacturing",
        focus: ["Energy Analytics", "Edge AI", "Process Optimization"],
        description:
          "Real-time production, equipment and energy data are connected to identify consumption patterns, process inefficiencies and optimization opportunities.",
        image: U("1553413077-190dd305871c"),
        sections: [],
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
        image: U("1551288049-bebda4e38f71"),
        sections: [],
      },
      {
        slug: "smart-water-network-monitoring",
        number: "02",
        sector: "Smart Water Management",
        title: "Smart Water Network Monitoring",
        focus: ["IoT", "Edge Analytics", "Predictive Intelligence"],
        description:
          "Distributed sensors and meters are connected through IoT and Edge Analytics to identify abnormal consumption, potential leaks and infrastructure anomalies.",
        image: U("1518770660439-4636190af475"),
        sections: [],
      },
      {
        slug: "intelligent-traffic-mobility-analytics",
        number: "03",
        sector: "Smart Mobility & Transport",
        title: "Intelligent Traffic & Mobility Analytics",
        focus: ["Computer Vision", "Edge AI", "Mobility Analytics"],
        description:
          "AI-powered traffic and video analytics monitor vehicle movement, congestion and traffic conditions in real time.",
        image: U("1606206873764-fd15e242df52"),
        sections: [],
      },
      {
        slug: "smart-building-intelligence",
        number: "04",
        sector: "Smart Infrastructure & Buildings",
        title: "Smart Building Intelligence",
        focus: ["IoT", "Edge AI", "Digital Twins", "Energy Analytics"],
        description:
          "Building systems and sensor networks are connected into an intelligent operations platform for energy, occupancy and equipment intelligence.",
        image: U("1581092160607-ee22621dd758"),
        sections: [],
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
