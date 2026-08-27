import Img from "@/components/Img";
// import { useEffect, useState } from "react";
// import ojasLogo from "@/assets/ojas-logo-header.webp";

// export default function InitialLoader() {
//   const [isLeaving, setIsLeaving] = useState(false);
//   const [isVisible, setIsVisible] = useState(true);

//   useEffect(() => {
//     const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//     let leaveTimer;
//     let minimumDisplayTimer;
//     let firstFrame;
//     let secondFrame;

//     const leave = () => {
//       if (reducedMotion) {
//         setIsVisible(false);
//         return;
//       }
//       firstFrame = window.requestAnimationFrame(() => {
//         secondFrame = window.requestAnimationFrame(() => {
//           setIsLeaving(true);
//           leaveTimer = window.setTimeout(() => setIsVisible(false), 360);
//         });
//       });
//     };

//     if (reducedMotion) {
//       setIsVisible(false);
//     } else {
//       // A short minimum keeps the launch screen perceptible on very fast loads.
//       minimumDisplayTimer = window.setTimeout(leave, 3000);
//     }
//     return () => {
//       window.cancelAnimationFrame(firstFrame);
//       window.cancelAnimationFrame(secondFrame);
//       window.clearTimeout(leaveTimer);
//       window.clearTimeout(minimumDisplayTimer);
//     };
//   }, []);

//   if (!isVisible) return null;

//   return (
//     <div className={`initial-loader${isLeaving ? " initial-loader-leaving" : ""}`} role="status" aria-live="polite" aria-label="Loading OJAS experience">
//       <div className="initial-loader-orbit" aria-hidden="true" />
//       <div className="initial-loader-content">
//         <div className="initial-loader-logo-wrap">
//           <Img className="initial-loader-logo" src={ojasLogo} alt="OJAS" />
//         </div>
//         <p className="initial-loader-tagline">Continuous innovation</p>
//         <div className="initial-loader-progress" aria-hidden="true"><span /></div>
//         <p className="initial-loader-status">Initializing experience...</p>
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import ojasLogo from "@/assets/ojas-logo-header.webp";

export default function InitialLoader() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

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

          leaveTimer = window.setTimeout(() => {
            setIsVisible(false);
          }, 650);
        });
      });
    };

    if (reducedMotion) {
      setIsVisible(false);
    } else {
      minimumDisplayTimer = window.setTimeout(leave, 2500);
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
  <div
    className={`initial-loader${
      isLeaving ? " initial-loader-leaving" : ""
    }`}
    role="status"
    aria-live="polite"
    aria-label="Loading OJAS experience"
  >
    {/* Ambient background */}
    <div className="initial-loader-glow initial-loader-glow-blue" />
    <div className="initial-loader-glow initial-loader-glow-pink" />

    {/* Technical grid */}
    <div className="initial-loader-grid" aria-hidden="true" />

    {/* Central system */}
    <div className="initial-loader-system" aria-hidden="true">
      <div className="initial-loader-orbit initial-loader-orbit-one" />
      <div className="initial-loader-orbit initial-loader-orbit-two" />
      <div className="initial-loader-orbit initial-loader-orbit-three" />

      <div className="initial-loader-core">
        <div className="initial-loader-core-glow" />
        <div className="initial-loader-core-ring" />

        <Img
          className="initial-loader-logo"
          src={ojasLogo}
          alt="OJAS"
        />
      </div>

      <span className="initial-loader-node initial-loader-node-one" />
      <span className="initial-loader-node initial-loader-node-two" />
      <span className="initial-loader-node initial-loader-node-three" />
      <span className="initial-loader-node initial-loader-node-four" />
    </div>

    {/* Content */}
    <div className="initial-loader-content">
      <p className="initial-loader-eyebrow">
        OJAS TECHNOLOGY SYSTEMS
      </p>

      <h1>
        BUILDING
        <span>WHAT COMES NEXT</span>
      </h1>

      <div className="initial-loader-progress" aria-hidden="true">
        <span />
      </div>

      <div className="initial-loader-status-row">
        <p className="initial-loader-status">
          Initializing systems
        </p>

        <p className="initial-loader-percent">
          <span>100</span>%
        </p>
      </div>

      {/* Footer now belongs to the content stack */}
      <div className="initial-loader-footer">
        <span>PHYSICAL AI</span>
        <i />
        <span>AUTONOMOUS SYSTEMS</span>
        <i />
        <span>ENGINEERING</span>
      </div>
    </div>
  </div>
);
}