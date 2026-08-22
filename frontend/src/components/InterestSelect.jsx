import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function InterestSelect({ id, value, options, onValueChange, invalid = false, testId }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const choose = (option) => {
    onValueChange(option);
    setOpen(false);
  };

  return (
    <div className="contact-select" ref={containerRef}>
      <button
        id={id}
        type="button"
        className="contact-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={invalid}
        aria-controls={`${id}-options`}
        onClick={() => setOpen((current) => !current)}
        data-testid={testId}
      >
        <span className={value ? "" : "contact-select-placeholder"}>{value || "Select an area"}</span>
        <ChevronDown size={17} aria-hidden="true" />
      </button>
      {open && (
        <div id={`${id}-options`} className="contact-select-options" role="listbox" aria-label="Subject / Interest">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={value === option}
              className={value === option ? "is-selected" : ""}
              onClick={() => choose(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
