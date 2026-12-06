// Topic-matched images for the "What we focus on" hover previews.
// Each rule maps keywords in a focus-area label to a short list of candidate images.
// Within one page, every focus area gets a different image (first unused candidate).
import visCard from "@/assets/technologies/ai-powered/ojas-vis-card.webp";
import predCard from "@/assets/technologies/ai-powered/ojas-pred-card.webp";
import anomalyCard from "@/assets/technologies/ai-powered/ojas-anamoly-card.webp";
import dataCard from "@/assets/technologies/ai-powered/ojas-dataanls-card.webp";
import twinCard from "@/assets/technologies/ai-powered/ojas-twin-card.webp";
import robotCard from "@/assets/technologies/physical-ai/ojas-robotic-card.webp";
import cobotCard from "@/assets/technologies/physical-ai/ojas-colbot-card.webp";
import autosysCard from "@/assets/technologies/physical-ai/ojas-autosys-card.webp";
import intelmacCard from "@/assets/technologies/physical-ai/ojas-intelmac-card.webp";
import embodiCard from "@/assets/technologies/physical-ai/ojas-embodai-card.webp";
import sensCard from "@/assets/technologies/industrial-automation/ojas-sens-card.webp";
import plcCard from "@/assets/technologies/industrial-automation/ojas-plc-card.webp";
import mesCard from "@/assets/technologies/industrial-automation/ojas-mes-card.webp";
import hmiCard from "@/assets/technologies/industrial-automation/ojas-hmi-card.webp";
import visbotCard from "@/assets/technologies/industrial-automation/ojas-visbot-card.webp";
import indusCard from "@/assets/technologies/industrial-automation/ojas-indus-card.webp";
import analyCard from "@/assets/technologies/ondevice-ai/ojas-analy-card.webp";
import compCard from "@/assets/technologies/ondevice-ai/ojas-comp-card.webp";
import realCard from "@/assets/technologies/ondevice-ai/ojas-real-card.webp";
import edgecompCard from "@/assets/technologies/ondevice-ai/ojas-edgecomp-card.webp";
import edgeintelCard from "@/assets/technologies/ondevice-ai/ojas-edgeintel-card.webp";
import testCard from "@/assets/technologies/semicon-engineering/ojas-test-card.webp";
import validCard from "@/assets/technologies/semicon-engineering/ojas-valid-card.webp";
import yieldCard from "@/assets/technologies/semicon-engineering/ojas-yield-card.webp";
import iotCard from "@/assets/Industries/tech-lisc/ojas-iot-card.webp";
import kepwareCard from "@/assets/Industries/tech-lisc/ojas-kepware-card.webp";
import nvidiaCard from "@/assets/Industries/tech-lisc/ojas-nvidia-card.webp";
import solarCard from "@/assets/Industries/process-manufacturing/ojas-solar-card.webp";
import oilCard from "@/assets/Industries/process-manufacturing/ojas-oil-card.webp";
import cementCard from "@/assets/Industries/process-manufacturing/ojas-cement-card.webp";
import cpgCard from "@/assets/Industries/process-manufacturing/ojas-cpg-card.webp";
import pharmaCard from "@/assets/Industries/process-manufacturing/ojas-pharma-card.webp";
import chemicalCard from "@/assets/Industries/process-manufacturing/ojas-chemical-card.webp";

// Order matters: the first matching rule wins.
const RULES = [
  [/test automation/, [testCard, validCard]],
  [/yield/, [yieldCard, dataCard]],
  [/traceab|fingerprint/, [mesCard, validCard]],
  [/packag/, [cpgCard, robotCard]],
  [/batch/, [pharmaCard, chemicalCard]],
  [/kiln/, [cementCard, oilCard]],
  [/grid/, [indusCard, solarCard]],
  [/energy|solar/, [solarCard, oilCard, indusCard]],
  [/safety/, [visCard, visbotCard]],
  [/real-time|edge ai|edge comp|edge intel/, [edgeintelCard, edgecompCard, realCard]],
  [/gpu|ai computing|industrial computing|industrial pcs|high-performance|embedded/, [nvidiaCard, edgecompCard, indusCard]],
  [/machine intelligence/, [intelmacCard, embodiCard]],
  [/robot|assembly|manufacturing automation/, [robotCard, autosysCard, cobotCard, visbotCard]],
  [/predictive|asset|maintenance|anomal/, [predCard, anomalyCard, sensCard]],
  [/vision|inspection|defect|scan/, [visCard, visbotCard, compCard, anomalyCard]],
  [/quality/, [anomalyCard, validCard, compCard]],
  [/iot|connectivity|sensor|data collection/, [iotCard, sensCard, kepwareCard]],
  [/scada|hmi|\bmes\b|\bplc\b|integration|ot\/it/, [plcCard, hmiCard, mesCard, kepwareCard]],
  [/process control|industrial applications/, [indusCard, plcCard]],
  [/analytic|intelligence|optimi[sz]ation|monitoring|oee|production|process/, [dataCard, analyCard, twinCard, predCard]],
];

// Used when no rule matches or every candidate is already taken on the page.
const POOL = [dataCard, indusCard, visCard, robotCard, predCard, edgecompCard, plcCard, twinCard, sensCard, analyCard];

/** Returns one image per label, all different from each other. */
export function pickFocusImages(labels) {
  const used = new Set();
  return labels.map((label) => {
    const key = label.toLowerCase();
    const rule = RULES.find(([re]) => re.test(key));
    const candidates = [...(rule ? rule[1] : []), ...POOL];
    const img = candidates.find((c) => !used.has(c)) || candidates[0];
    used.add(img);
    return img;
  });
}
