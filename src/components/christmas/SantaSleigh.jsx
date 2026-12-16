import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import sleighCutout from "@/assets/christmas/cinematic-santa-sleigh.png";
import "./SantaSleigh.css";

const TRAIL_MOTES = [
  { left: "86%", top: "46%", size: 4.5, delay: "0s" },
  { left: "66%", top: "30%", size: 3.5, delay: "0.22s" },
  { left: "46%", top: "62%", size: 4.5, delay: "0.42s" },
  { left: "26%", top: "38%", size: 3.5, delay: "0.62s" },
  { left: "8%", top: "52%", size: 3, delay: "0.82s" },
];

/**
 * 60fps slow, graceful GSAP GPU-only Santa sleigh glide across the 10s intro.
 */
export default function SantaSleigh({ active = true, onComplete }) {
  const carrierRef = useRef(null);

  useEffect(() => {
    if (!active || !carrierRef.current) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (prefersReduced) {
      const quick = setTimeout(() => onComplete?.(), 900);
      return () => clearTimeout(quick);
    }

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const vw = window.innerWidth;
    const startX = isMobile ? -190 : -vw * 0.2;
    const endX = isMobile ? vw + 40 : vw * 0.88;
    const duration = 9.4;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete?.();
        },
      });

      // Slow, steady, stutter-free GPU glide across the upper winter sky
      tl.fromTo(
        carrierRef.current,
        {
          x: startX,
          y: isMobile ? 10 : 16,
          scale: isMobile ? 0.9 : 0.86,
          rotation: -1.2,
          opacity: 0,
          force3D: true,
        },
        {
          x: endX,
          y: isMobile ? -10 : -14,
          scale: isMobile ? 0.96 : 0.98,
          rotation: 1.2,
          duration,
          ease: "none",
          force3D: true,
        },
        0
      )
        .to(
          carrierRef.current,
          {
            opacity: 1,
            duration: 1.0,
            ease: "sine.out",
          },
          0
        )
        .to(
          carrierRef.current,
          {
            opacity: 0,
            duration: 1.0,
            ease: "sine.in",
          },
          duration - 1.0
        );
    }, carrierRef);

    return () => ctx.revert();
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <div className="skz-sleigh-stage" aria-hidden="true">
      <div ref={carrierRef} className="skz-sleigh-carrier">
        <div className="skz-sleigh-frame">
          <div className="skz-gold-trail">
            {TRAIL_MOTES.map((mote, idx) => (
              <span
                key={idx}
                className="skz-gold-mote"
                style={{
                  left: mote.left,
                  top: mote.top,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  animationDelay: mote.delay,
                }}
              />
            ))}
          </div>

          <img
            src={sleighCutout}
            alt=""
            className="skz-sleigh-img"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}
