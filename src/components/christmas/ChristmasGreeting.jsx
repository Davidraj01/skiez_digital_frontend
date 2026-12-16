import React from "react";
import "./ChristmasGreeting.css";

/**
 * Refined responsive glassmorphism Christmas greeting card displayed smoothly
 * alongside the photorealistic winter tree & Santa flight.
 */
export default function ChristmasGreeting({ onExplore }) {
  return (
    <div className="skz-greet-layer">
      <div className="skz-greet-card">
        <div className="skz-greet-top-rule" aria-hidden="true" />
        <div className="skz-greet-sheen" aria-hidden="true" />

        <div className="skz-greet-badge">
          <span className="skz-greet-dot" aria-hidden="true" />
          <span>SKIEZ DIGITAL</span>
        </div>

        <h2 className="skz-greet-title">Merry Christmas!</h2>

        <p className="skz-greet-sub">
          Celebrating Innovation, Creativity &amp; New Beginnings.
        </p>

        <p className="skz-greet-copy">
          Wishing you a joyful season filled with inspiration, success, and luminous growth.
        </p>

        <div className="skz-greet-actions">
          <button type="button" className="skz-greet-cta" onClick={onExplore}>
            <span>Explore Skiez Digital</span>
            <span aria-hidden="true">→</span>
          </button>
          <span className="skz-greet-timer">Holiday Edition</span>
        </div>

        <div className="skz-greet-progress" aria-hidden="true">
          <div className="skz-greet-progress-fill" />
        </div>
      </div>
    </div>
  );
}
