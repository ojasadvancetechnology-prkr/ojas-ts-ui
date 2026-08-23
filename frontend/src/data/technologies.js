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
    image: heroU("1620712943543-bcc4688e7485"),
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
      image:
        "https://images.pexels.com/photos/36522025/pexels-photo-36522025.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=760&w=1100",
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
};

export const getTechnology = (slug) => TECHNOLOGY_DETAILS[slug] || null;
export const TECHNOLOGY_SLUGS = Object.keys(TECHNOLOGY_DETAILS);
