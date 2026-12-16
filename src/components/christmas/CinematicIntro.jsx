import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import luxuryTreeCutout from "@/assets/christmas/luxury-tree-cutout.png";
import { startJingleBellsPlayback } from "./jingleBellsAudio";
import SnowParticleSystem from "./SnowParticleSystem";
import SantaSleigh from "./SantaSleigh";
import ChristmasGreeting from "./ChristmasGreeting";
import "./CinematicIntro.css";

function SnowyLandscapeHorizon() {
  return (
    <div className="skz-cine-horizon" aria-hidden="true">
      <svg viewBox="0 0 1440 180" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skz-horizon-ridge" x1="720" y1="20" x2="720" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f2848" />
            <stop offset="100%" stopColor="#05080F" />
          </linearGradient>
          <linearGradient id="skz-horizon-snow" x1="720" y1="120" x2="720" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#05080F" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          d="M0 150L190 80L390 128L620 56L840 126L1080 68L1300 116L1440 64V180H0V150Z"
          fill="url(#skz-horizon-ridge)"
          opacity="0.7"
        />
        <path
          d="M0 154C270 132 520 150 780 156C1050 162 1260 136 1440 148V180H0V154Z"
          fill="url(#skz-horizon-snow)"
        />
      </svg>
    </div>
  );
}

/**
 * Silky 60fps 10-second Christmas celebration intro featuring
 * slow, stutter-free Santa flight, photorealistic natural evergreen tree, snow, and greeting card.
 */
export default function CinematicIntro({ open, onComplete }) {
  const [exiting, setExiting] = useState(false);

  const rootRef = useRef(null);
  const treeRef = useRef(null);
  const exitingRef = useRef(false);
  const finishTimerRef = useRef(null);

  // Start pre-synthesized 7s stereo Jingle Bells BGM immediately with zero delay
  useEffect(() => {
    if (!open || exiting) return undefined;
    return startJingleBellsPlayback();
  }, [open, exiting]);

  useEffect(() => {
    if (!open || !rootRef.current) return undefined;

    exitingRef.current = false;
    setExiting(false);

    const node = rootRef.current;
    gsap.killTweensOf(node);

    const ctx = gsap.context(() => {
      // Keep backdrop immediately opaque so homepage never flashes underneath
      gsap.set(node, { opacity: 1 });
      if (treeRef.current) {
        gsap.fromTo(
          treeRef.current,
          { opacity: 0.72, scale: 0.99, force3D: true },
          { opacity: 1, duration: 0.45, ease: "sine.out", force3D: true }
        );
        gsap.to(treeRef.current, {
          scale: 1.03,
          duration: 9.8,
          ease: "sine.inOut",
          force3D: true,
        });
      }
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.killTweensOf(node);
      if (finishTimerRef.current) {
        clearTimeout(finishTimerRef.current);
        finishTimerRef.current = null;
      }
    };
  }, [open]);

  const handleExit = useCallback(
    (fast = false) => {
      if (exitingRef.current) return;
      exitingRef.current = true;
      setExiting(true);

      const fadeDuration = fast ? 0.32 : 0.75;
      const doneMs = fast ? 330 : 770;

      if (rootRef.current) {
        gsap.killTweensOf(rootRef.current);
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: fadeDuration,
          ease: "sine.inOut",
        });
      }

      if (finishTimerRef.current) {
        clearTimeout(finishTimerRef.current);
      }
      finishTimerRef.current = setTimeout(() => {
        finishTimerRef.current = null;
        onComplete?.();
      }, doneMs);
    },
    [onComplete]
  );

  // Smoothly dissolve into Skiez Digital website as soon as Santa completes 9.4s flight (10.0s total)
  const handleFlightComplete = useCallback(() => {
    handleExit(false);
  }, [handleExit]);

  const handleSkipOrExplore = useCallback(() => {
    handleExit(true);
  }, [handleExit]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") handleSkipOrExplore();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, handleSkipOrExplore]);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Skiez Digital Merry Christmas Greeting"
      className={`skz-cine-root ${exiting ? "skz-cine-root--exiting" : ""}`}
    >
      <div className="skz-cine-backdrop" aria-hidden="true" />
      <div className="skz-cine-aurora" aria-hidden="true" />
      <div className="skz-cine-moon" aria-hidden="true" />

      <SnowParticleSystem variant="intro" enabled={!exiting} />
      <div className="skz-cine-fog" aria-hidden="true" />
      <SnowyLandscapeHorizon />

      {/* Photorealistic Luxury Evergreen Christmas Tree (clean transparent edge, zero halo) */}
      <div ref={treeRef} className="skz-cine-tree-stage" aria-hidden="true">
        <img
          src={luxuryTreeCutout}
          alt=""
          className="skz-cine-tree-img"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Slow, Silky 60fps Photorealistic Santa Sleigh Flight */}
      <SantaSleigh active={!exiting} onComplete={handleFlightComplete} />

      {/* Professional Glassmorphism Merry Christmas Greeting Card */}
      <ChristmasGreeting onExplore={handleSkipOrExplore} />

      {/* Top-Right Minimal Skip Control */}
      <div className="skz-cine-hud">
        <button
          type="button"
          onClick={handleSkipOrExplore}
          className="skz-cine-btn"
          aria-label="Skip intro"
        >
          <span>Skip Intro</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
