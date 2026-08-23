import { useEffect, useState } from "react";
import ojasLogo from "@/assets/ojas-logo-header.png";

export default function InitialLoader() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let leaveTimer;
    let minimumDisplayTimer;
    let firstFrame;
    let secondFrame;

    const leave = () => {
      if (reducedMotion) {
        setIsVisible(false);
        return;
      }
      firstFrame = window.requestAnimationFrame(() => {
        secondFrame = window.requestAnimationFrame(() => {
          setIsLeaving(true);
          leaveTimer = window.setTimeout(() => setIsVisible(false), 360);
        });
      });
    };

    if (reducedMotion) {
      setIsVisible(false);
    } else {
      // A short minimum keeps the launch screen perceptible on very fast loads.
      minimumDisplayTimer = window.setTimeout(leave, 30000);
    }
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(minimumDisplayTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`initial-loader${isLeaving ? " initial-loader-leaving" : ""}`} role="status" aria-live="polite" aria-label="Loading OJAS experience">
      <div className="initial-loader-orbit" aria-hidden="true" />
      <div className="initial-loader-content">
        <div className="initial-loader-logo-wrap">
          <img className="initial-loader-logo" src={ojasLogo} alt="OJAS" />
        </div>
        <p className="initial-loader-tagline">Continuous innovation</p>
        <div className="initial-loader-progress" aria-hidden="true"><span /></div>
        <p className="initial-loader-status">Initializing experience...</p>
      </div>
    </div>
  );
}
