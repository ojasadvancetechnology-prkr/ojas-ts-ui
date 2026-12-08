import Img from "@/components/Img";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X, ArrowUpRight } from "lucide-react";
import comingSoonImage from "@/assets/coming-soon.webp";

export default function ComingSoonModal({ onClose }) {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const modal = (
    <div
      className="coming-soon-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="OJAS upcoming technologies"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="coming-soon-modal">
        <button
          type="button"
          className="coming-soon-modal-close"
          onClick={onClose}
          aria-label="Close coming soon panel"
        >
          <X size={20} />
        </button>

        <div className="coming-soon-modal-image-wrap">
          <Img
            src={comingSoonImage}
            alt="OJAS upcoming technology areas"
            className="coming-soon-modal-image"
          />

          <div className="coming-soon-modal-image-shade" />
        </div>

        <div className="coming-soon-modal-content">
          <div>
            <div className="eyebrow">
              OJAS · WHAT COMES NEXT
            </div>

            <h2>
              Intelligence is
              <span> expanding.</span>
            </h2>

            <p>
              New capabilities across Physical AI, edge intelligence,
              autonomous systems and advanced engineering are coming soon.
            </p>
          </div>

          <button
            type="button"
            className="coming-soon-modal-continue"
            onClick={onClose}
          >
            Explore OJAS
            <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}