import React, { useEffect, useRef, useState } from "react";
import SnowParticleSystem from "./SnowParticleSystem";
import InteractiveOrnaments from "./InteractiveOrnaments";
import "./ChristmasEffects.css";

const WARM_GLINT_DELAYS = [
  "0s",
  "0.6s",
  "1.3s",
  "0.3s",
  "1.7s",
  "0.9s",
  "2.1s",
  "0.4s",
  "1.5s",
  "0.8s",
  "1.9s",
  "0.2s",
];

/**
 * Clean, minimal homepage Christmas effects:
 * - Warm-white header micro-glow along navbar edge
 * - Fine, slow ambient snowfall
 * - Single bottom-left 3D gold ornament
 * - Subtle gold cursor sparkle interaction
 * Intentionally omits Santa flybys, greeting pills, and replay buttons.
 */
export default function ChristmasEffects({ active, onLaunchCelebration }) {
  const [sparkles, setSparkles] = useState([]);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  const lastSparkRef = useRef(0);
  const timersRef = useRef([]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!active || isMobile || typeof window === "undefined") return undefined;

    const finePointer = window.matchMedia?.("(pointer: fine)")?.matches;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!finePointer || reduced) return undefined;

    const onMove = (e) => {
      const now = performance.now();
      if (now - lastSparkRef.current < 85) return;
      lastSparkRef.current = now;

      const id = `${now}-${e.clientX}`;
      setSparkles((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY }]);

      const tid = setTimeout(() => {
        setSparkles((prev) => prev.filter((item) => item.id !== id));
      }, 650);
      timersRef.current.push(tid);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
      setSparkles([]);
    };
  }, [active, isMobile]);

  if (!active) return null;

  const glints = isMobile
    ? WARM_GLINT_DELAYS.filter((_, i) => i % 2 === 0)
    : WARM_GLINT_DELAYS;

  return (
    <>
      {/* Elegant Warm-White Header Lighting */}
      <div className="skz-header-warm-glow" aria-hidden="true">
        {glints.map((delay, idx) => (
          <span
            key={idx}
            className="skz-warm-pinpoint"
            style={{ animationDelay: delay }}
          />
        ))}
      </div>

      {/* Fine, Slow Ambient Snowfall */}
      <SnowParticleSystem variant="ambient" enabled />

      {/* Minimal Bottom-Left 3D Ornament Launcher */}
      <InteractiveOrnaments onLaunchCelebration={onLaunchCelebration} />

      {/* Subtle Gold Mouse Sparkles */}
      <div className="skz-fx-sparkles" aria-hidden="true">
        {sparkles.map((sp) => (
          <span
            key={sp.id}
            className="skz-fx-sparkle"
            style={{ left: `${sp.x}px`, top: `${sp.y}px` }}
          />
        ))}
      </div>
    </>
  );
}
