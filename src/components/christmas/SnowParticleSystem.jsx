import React, { useEffect, useState } from "react";
import "./SnowParticleSystem.css";

// Balanced 36-particle snow bank with refined sizes across crystal snowflakes, gold sparkles, and orbs
const PARTICLE_BANK = [
  { left: "2%", size: 20, shape: "crystal", duration: 12.6, delay: -2.1, drift: "24px", opacity: 0.8 },
  { left: "5%", size: 7.0, shape: "mg", duration: 11.4, delay: -6.4, drift: "-15px", opacity: 0.74 },
  { left: "8%", size: 14, shape: "star", duration: 14.2, delay: -3.2, drift: "16px", opacity: 0.75 },
  { left: "11%", size: 9.0, shape: "fg", duration: 10.6, delay: -8.5, drift: "-22px", opacity: 0.7 },
  { left: "14%", size: 18, shape: "crystal", duration: 13.8, delay: -1.6, drift: "18px", opacity: 0.78 },
  { left: "17%", size: 4.5, shape: "bg", duration: 16.4, delay: -10.4, drift: "-12px", opacity: 0.52 },
  { left: "20%", size: 21, shape: "crystal", duration: 12.1, delay: -5.2, drift: "22px", opacity: 0.8 },
  { left: "23%", size: 8.5, shape: "fg", duration: 9.8, delay: -4.1, drift: "-20px", opacity: 0.68 },
  { left: "26%", size: 13, shape: "star", duration: 15.0, delay: -7.7, drift: "15px", opacity: 0.72 },
  { left: "29%", size: 6.5, shape: "mg", duration: 12.8, delay: -2.3, drift: "-16px", opacity: 0.74 },
  { left: "32%", size: 19, shape: "crystal", duration: 11.8, delay: -9.1, drift: "20px", opacity: 0.78 },
  { left: "35%", size: 4.5, shape: "bg", duration: 16.0, delay: -5.0, drift: "-12px", opacity: 0.5 },
  { left: "38%", size: 15, shape: "star", duration: 13.4, delay: -6.8, drift: "16px", opacity: 0.76 },
  { left: "41%", size: 9.5, shape: "fg", duration: 10.2, delay: -1.9, drift: "-22px", opacity: 0.72 },
  { left: "44%", size: 21, shape: "crystal", duration: 14.4, delay: -11.3, drift: "18px", opacity: 0.78 },
  { left: "47%", size: 7.0, shape: "mg", duration: 12.2, delay: -3.7, drift: "-16px", opacity: 0.74 },
  { left: "50%", size: 15, shape: "star", duration: 11.6, delay: -8.2, drift: "20px", opacity: 0.74 },
  { left: "53%", size: 5.0, shape: "bg", duration: 15.8, delay: -5.5, drift: "-12px", opacity: 0.52 },
  { left: "56%", size: 22, shape: "crystal", duration: 13.0, delay: -9.6, drift: "18px", opacity: 0.8 },
  { left: "59%", size: 9.0, shape: "fg", duration: 10.4, delay: -1.2, drift: "-20px", opacity: 0.72 },
  { left: "62%", size: 13, shape: "star", duration: 14.8, delay: -7.1, drift: "14px", opacity: 0.72 },
  { left: "65%", size: 6.5, shape: "mg", duration: 12.7, delay: -4.4, drift: "-16px", opacity: 0.74 },
  { left: "68%", size: 19, shape: "crystal", duration: 11.2, delay: -10.2, drift: "22px", opacity: 0.78 },
  { left: "71%", size: 6.5, shape: "mg", duration: 13.3, delay: -2.8, drift: "-14px", opacity: 0.72 },
  { left: "74%", size: 14, shape: "star", duration: 15.2, delay: -6.1, drift: "14px", opacity: 0.72 },
  { left: "77%", size: 9.5, shape: "fg", duration: 10.9, delay: -12.4, drift: "-20px", opacity: 0.74 },
  { left: "80%", size: 21, shape: "crystal", duration: 13.5, delay: -3.9, drift: "20px", opacity: 0.8 },
  { left: "83%", size: 5.0, shape: "bg", duration: 15.6, delay: -8.8, drift: "-12px", opacity: 0.54 },
  { left: "86%", size: 14, shape: "star", duration: 12.4, delay: -0.9, drift: "16px", opacity: 0.74 },
  { left: "89%", size: 7.0, shape: "mg", duration: 11.5, delay: -7.4, drift: "-16px", opacity: 0.76 },
  { left: "91%", size: 17, shape: "crystal", duration: 14.1, delay: -5.6, drift: "18px", opacity: 0.78 },
  { left: "93%", size: 8.5, shape: "fg", duration: 10.0, delay: -11.1, drift: "-22px", opacity: 0.7 },
  { left: "95%", size: 15, shape: "star", duration: 13.9, delay: -2.6, drift: "15px", opacity: 0.76 },
  { left: "96%", size: 6.5, shape: "mg", duration: 12.0, delay: -9.4, drift: "-15px", opacity: 0.74 },
  { left: "98%", size: 20, shape: "crystal", duration: 13.2, delay: -4.8, drift: "20px", opacity: 0.8 },
  { left: "99%", size: 5.0, shape: "bg", duration: 16.5, delay: -1.4, drift: "-12px", opacity: 0.52 },
];

function CrystalSnowflakeSvg() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g className="skz-crystal-stroke" strokeWidth="1.45" strokeLinecap="round">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="3.34" y1="7" x2="20.66" y2="17" />
        <line x1="20.66" y1="7" x2="3.34" y2="17" />
        {/* Delicate crystal branches */}
        <path d="M9.6 4.4L12 6.8L14.4 4.4" />
        <path d="M9.6 19.6L12 17.2L14.4 19.6" />
        <path d="M5.2 5.4L6.8 8.6L3.6 9.6" />
        <path d="M18.8 18.6L17.2 15.4L20.4 14.4" />
        <path d="M18.8 5.4L17.2 8.6L20.4 9.6" />
        <path d="M5.2 18.6L6.8 15.4L3.6 14.4" />
      </g>
      <circle cx="12" cy="12" r="1.6" className="skz-crystal-core" />
    </svg>
  );
}

function GoldDiamondStarSvg() {
  return (
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M10 1L12.1 7.9L19 10L12.1 12.1L10 19L7.9 12.1L1 10L7.9 7.9L10 1Z"
        className="skz-star-fill"
      />
    </svg>
  );
}

/**
 * Multi-shape GPU-accelerated snow simulation featuring rotating 6-point crystal
 * snowflakes, champagne-gold diamond sparkles, and gentle snow flurries.
 */
export default function SnowParticleSystem({ variant = "ambient", enabled = true }) {
  const [viewportTier, setViewportTier] = useState(() => {
    if (typeof window === "undefined") return "desktop";
    if (window.innerWidth < 640) return "mobile";
    if (window.innerWidth < 1024) return "tablet";
    return "desktop";
  });

  useEffect(() => {
    const updateTier = () => {
      if (window.innerWidth < 640) setViewportTier("mobile");
      else if (window.innerWidth < 1024) setViewportTier("tablet");
      else setViewportTier("desktop");
    };
    window.addEventListener("resize", updateTier, { passive: true });
    return () => window.removeEventListener("resize", updateTier);
  }, []);

  if (!enabled) return null;

  let particles = PARTICLE_BANK;
  if (viewportTier === "mobile") {
    particles = PARTICLE_BANK.filter((_, idx) => idx % 2 === 0);
  } else if (viewportTier === "tablet" && variant === "ambient") {
    particles = PARTICLE_BANK.filter((_, idx) => idx % 3 !== 2);
  }

  return (
    <div className={`skz-snow-root skz-snow-root--${variant}`} aria-hidden="true">
      {particles.map((p, idx) => (
        <span
          key={idx}
          className={`skz-snow-particle skz-snow-particle--${p.shape}`}
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--skz-p-drift": p.drift,
            "--skz-p-opacity": p.opacity,
          }}
        >
          {p.shape === "crystal" && <CrystalSnowflakeSvg />}
          {p.shape === "star" && <GoldDiamondStarSvg />}
        </span>
      ))}
    </div>
  );
}
