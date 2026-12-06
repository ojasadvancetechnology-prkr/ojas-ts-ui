import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import Img from "@/components/Img";
import IconByName from "@/components/IconByName";
import { useContactDialog } from "@/components/ContactDialog";

function Column({ title, items }) {
  if (!items?.length) return null;
  return (
    <div className="dm-col">
      <h4>{title}</h4>
      <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

// Accessible detail popup used by service cards, application cards and pillars.
// item: { title, tag?, icon?, image?, summary?, details?, features?, applications?, benefits? }
export default function DetailModal({ item, onClose, enquiryLabel = "Enquire about this" }) {
  const closeRef = useRef(null);
  const { openContactDialog } = useContactDialog();

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const enquire = () => {
    onClose();
    openContactDialog();
  };

  return createPortal(
    <div className="dm-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="dm" role="dialog" aria-modal="true" aria-label={item.title} data-testid="detail-modal">
        <button ref={closeRef} type="button" className="dm-close" onClick={onClose} aria-label="Close details"><X size={20} /></button>
        {item.image && (
          <div className="dm-media">
            <Img src={item.image} alt="" />
            <div className="dm-media-shade" />
          </div>
        )}
        <div className="dm-body">
          <div className="dm-head">
            {item.icon && <span className="dm-icon"><IconByName name={item.icon} size={22} /></span>}
            <div>
              {item.tag && <div className="eyebrow">{item.tag}</div>}
              <h3>{item.title}</h3>
            </div>
          </div>
          {item.details || item.summary ? <p className="dm-text">{item.details || item.summary}</p> : null}
          <div className="dm-cols">
            <Column title="Technical features" items={item.features} />
            <Column title="Applications" items={item.applications} />
            <Column title="Benefits" items={item.benefits} />
          </div>
          <div className="dm-actions">
            <button type="button" className="button-outline" onClick={onClose}><ArrowLeft size={16} /> Back</button>
            <button type="button" className="button-primary" onClick={enquire}>{enquiryLabel} <ArrowUpRight size={16} /></button>
          </div>
        </div>
      </section>
    </div>,
    document.body,
  );
}
