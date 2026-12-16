import React, { useCallback, useEffect, useState } from "react";
import sleighCutout from "@/assets/christmas/cinematic-santa-sleigh.png";
import luxuryTreeCutout from "@/assets/christmas/luxury-tree-cutout.png";
import { prepareJingleBellsBuffer } from "./jingleBellsAudio";
import CinematicIntro from "./CinematicIntro";
import ChristmasEffects from "./ChristmasEffects";
import "./ChristmasExperience.css";

const SESSION_KEY = "skiez_digital_xmas_2026_intro_v2";

/**
 * Orchestrates the Skiez Digital Christmas experience across all public routes:
 * - Starts synchronously open on frame 1 of first visit (never flashing homepage underneath)
 *   while remaining skipped for static crawler snapshots (`ReactSnap`).
 * - Subsequent launches occur ONLY when clicking the bottom-left Christmas tree button.
 */
export default function ChristmasExperience() {
  const [introOpen, setIntroOpen] = useState(() => {
    if (typeof window === "undefined") return false;
    if (typeof navigator !== "undefined" && /ReactSnap/i.test(navigator.userAgent || "")) {
      return false;
    }
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== "1";
    } catch {
      return true;
    }
  });

  // Pre-decode transparent assets, pre-synthesize 10s audio buffer, and lock first-visit flag
  useEffect(() => {
    if (typeof window === "undefined") return;

    [sleighCutout, luxuryTreeCutout].forEach((src) => {
      const img = new Image();
      img.src = src;
      img.decode?.().catch(() => {});
    });

    prepareJingleBellsBuffer().catch(() => {});

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) !== "1") {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      }
    } catch {
      // Ignore storage access errors in restricted modes
    }
  }, []);

  const closeIntro = useCallback(() => {
    setIntroOpen(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted modes
    }
  }, []);

  const launchManualIntro = useCallback(() => {
    setIntroOpen((currentlyOpen) => (currentlyOpen ? currentlyOpen : true));
  }, []);

  return (
    <div className="skz-experience-shell">
      <CinematicIntro open={introOpen} onComplete={closeIntro} />
      <ChristmasEffects
        active={!introOpen}
        onLaunchCelebration={launchManualIntro}
      />
    </div>
  );
}
