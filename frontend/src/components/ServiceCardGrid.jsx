import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Img from "@/components/Img";
import IconByName from "@/components/IconByName";
import DetailModal from "@/components/DetailModal";

// Grid of clickable cards; clicking one opens its detail popup.
export default function ServiceCardGrid({ items, testPrefix = "service", tagLabel }) {
  const [active, setActive] = useState(null);
  return (
    <>
      <div className="service-grid">
        {items.map((item, index) => (
          <button
            type="button"
            key={item.slug}
            className="service-card"
            onClick={() => setActive(item)}
            aria-haspopup="dialog"
            data-testid={`${testPrefix}-card-${item.slug}`}
          >
            <span className="service-card-media">
              <Img src={item.image} alt="" loading="lazy" />
              <span className="service-card-shade" />
              <span className="service-card-index">{String(index + 1).padStart(2, "0")}</span>
            </span>
            <span className="service-card-body">
              <span className="service-card-icon"><IconByName name={item.icon} size={18} /></span>
              {tagLabel && <span className="application-tag">{tagLabel}</span>}
              <span className="service-card-title">{item.title}</span>
              <span className="service-card-text">{item.summary}</span>
              <span className="card-link">View details <ArrowRight size={15} /></span>
            </span>
          </button>
        ))}
      </div>
      {active && <DetailModal item={active} onClose={() => setActive(null)} />}
    </>
  );
}
