import React, { useState } from "react";
import luxuryTreeCutout from "@/assets/christmas/luxury-tree-cutout.png";
import { unlockChristmasAudio } from "./jingleBellsAudio";
import "./InteractiveOrnaments.css";

// Two realistic alternating LED fairy-light circuits mapped inside the evergreen boughs
const LIGHT_CIRCUIT_A = [
  { left: "48%", top: "19%", delay: "0s" },
  { left: "41%", top: "32%", delay: "0.35s" },
  { left: "56%", top: "40%", delay: "0.7s" },
  { left: "34%", top: "51%", delay: "0.2s" },
  { left: "51%", top: "57%", delay: "0.9s" },
  { left: "67%", top: "68%", delay: "0.5s" },
  { left: "27%", top: "77%", delay: "1.1s" },
];

const LIGHT_CIRCUIT_B = [
  { left: "53%", top: "26%", delay: "1.2s" },
  { left: "45%", top: "43%", delay: "0.15s" },
  { left: "61%", top: "50%", delay: "0.8s" },
  { left: "39%", top: "63%", delay: "1.45s" },
  { left: "57%", top: "72%", delay: "0.4s" },
  { left: "44%", top: "82%", delay: "1.05s" },
  { left: "73%", top: "80%", delay: "0.65s" },
];

const RISING_MOTES = [
  { left: "32%", bottom: "36%", delay: "0s" },
  { left: "54%", bottom: "48%", delay: "1.6s" },
  { left: "66%", bottom: "28%", delay: "3.1s" },
];

/**
 * Miniature brushed-gold spherical sleigh bells charm tucked subtly beside the tree base.
 */
function MiniatureBellsAccent() {
  return (
    <svg
      viewBox="0 0 42 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="skz-tree-bells"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skz-real-bell" x1="6" y1="8" x2="36" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="35%" stopColor="#E8D5A3" />
          <stop offset="78%" stopColor="#C9A227" />
          <stop offset="100%" stopColor="#7C5810" />
        </linearGradient>
        <linearGradient id="skz-real-bow" x1="12" y1="3" x2="30" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#b91c1c" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
      </defs>
      <g className="skz-bells-group">
        <g transform="rotate(-14 15 16)">
          <path
            d="M15 11C10.5 11 8.5 15.2 7.8 21.5L5.8 24.8H24.2L22.2 21.5C21.5 15.2 19.5 11 15 11Z"
            fill="url(#skz-real-bell)"
            stroke="#78530e"
            strokeWidth="0.8"
          />
          <circle cx="15" cy="26.5" r="1.9" fill="#D4AF37" stroke="#78530e" strokeWidth="0.6" />
        </g>
        <g transform="rotate(15 26 17)">
          <path
            d="M26 12C21.5 12 19.5 16.2 18.8 22.5L16.8 25.8H35.2L33.2 22.5C32.5 16.2 30.5 12 26 12Z"
            fill="url(#skz-real-bell)"
            stroke="#78530e"
            strokeWidth="0.8"
          />
          <circle cx="26" cy="27.5" r="1.9" fill="#D4AF37" stroke="#78530e" strokeWidth="0.6" />
        </g>
        <path d="M20.5 11C15.5 6 11.5 7.5 13 11.5C14.5 14 18.8 12.5 20.5 11Z" fill="url(#skz-real-bow)" />
        <path d="M20.5 11C25.5 6 29.5 7.5 28 11.5C26.5 14 22.2 12.5 20.5 11Z" fill="url(#skz-real-bow)" />
        <circle cx="20.5" cy="11" r="2.1" fill="#991b1b" stroke="#E8D5A3" strokeWidth="0.6" />
      </g>
    </svg>
  );
}

/**
 * Enlarged Photorealistic Evergreen Christmas Tree & Brushed-Gold Bells launcher.
 * Features gentle organic breeze sway, alternating on/off LED light circuits,
 * tactile hover jingle-shake physics, and instant 0ms audio/intro launch.
 */
export default function InteractiveOrnaments({ onLaunchCelebration }) {
  const [tiltVars, setTiltVars] = useState({});

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltVars({
      "--skz-f-rx": `${(-ny * 10).toFixed(1)}deg`,
      "--skz-f-ry": `${(nx * 10).toFixed(1)}deg`,
    });
  };

  const handleClick = () => {
    unlockChristmasAudio();
    onLaunchCelebration?.();
  };

  return (
    <div
      className="skz-festive-dock"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTiltVars({})}
    >
      <button
        type="button"
        className="skz-festive-btn"
        style={tiltVars}
        onClick={handleClick}
        aria-label="Launch Christmas Celebration"
      >
        <div className="skz-tree-3d-stage">
          <div className="skz-tree-living-wrap">
            <img
              src={luxuryTreeCutout}
              alt=""
              className="skz-tree-photo"
              loading="eager"
              decoding="async"
            />

            {/* Top 8-point Gold Star Halo On/Off Gleam */}
            <span className="skz-star-top-gleam" aria-hidden="true" />

            {/* Circuit A: Warm Ivory Fairy Lights (On/Off Cycle) */}
            {LIGHT_CIRCUIT_A.map((pt, idx) => (
              <span
                key={`a-${idx}`}
                className="skz-tree-twinkle skz-tree-twinkle--a"
                style={{
                  left: pt.left,
                  top: pt.top,
                  animationDelay: pt.delay,
                }}
                aria-hidden="true"
              />
            ))}

            {/* Circuit B: Champagne-Gold Fairy Lights (Alternating On/Off Cycle) */}
            {LIGHT_CIRCUIT_B.map((pt, idx) => (
              <span
                key={`b-${idx}`}
                className="skz-tree-twinkle skz-tree-twinkle--b"
                style={{
                  left: pt.left,
                  top: pt.top,
                  animationDelay: pt.delay,
                }}
                aria-hidden="true"
              />
            ))}

            {/* Subtle Rising Warm Gold Spark Motes */}
            {RISING_MOTES.map((m, idx) => (
              <span
                key={`m-${idx}`}
                className="skz-tree-mote"
                style={{
                  left: m.left,
                  bottom: m.bottom,
                  animationDelay: m.delay,
                }}
                aria-hidden="true"
              />
            ))}

            <MiniatureBellsAccent />
          </div>
        </div>
      </button>

      <span className="skz-festive-tooltip" role="tooltip">
        <span className="skz-tooltip-dot" aria-hidden="true" />
        <span>Play Christmas Intro</span>
      </span>
    </div>
  );
}
