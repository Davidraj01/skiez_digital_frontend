import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import studioIllustrationImg from "../assets/tamilnadu-global-hub.jpg";

function useCountUp(target, isActive, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isActive) return undefined;
    const end = Number(target) || 0;
    if (end <= 0) {
      setValue(0);
      return undefined;
    }

    let frame = 0;
    const fps = 60;
    const totalFrames = Math.max(1, Math.round((duration / 1000) * fps));
    const step = end / totalFrames;

    const id = setInterval(() => {
      frame += 1;
      if (frame >= totalFrames) {
        setValue(end);
        clearInterval(id);
      } else {
        setValue(Math.round(step * frame));
      }
    }, Math.round(1000 / fps));

    return () => clearInterval(id);
  }, [target, isActive, duration]);

  return value;
}

/**
 * Executive Midnight Fiber-Optic Global Network Canvas:
 * Renders a Chennai -> Global delivery constellation with curved fiber-optic arcs,
 * travelling light data packets, and subtle aurora depth across dark navy glass.
 */
function GlobalNetworkMotionCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    let animId = null;
    let width = 0;
    let height = 0;
    let t = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, width * dpr);
      canvas.height = Math.max(1, height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Normalized spatial network hubs representing Tamil Nadu origin & global endpoints
    const hubs = [
      { x: 0.28, y: 0.52, hub: true },  // Primary Tamil Nadu Delivery Origin
      { x: 0.08, y: 0.22, hub: false },
      { x: 0.14, y: 0.82, hub: false },
      { x: 0.48, y: 0.16, hub: false },
      { x: 0.56, y: 0.86, hub: false },
      { x: 0.72, y: 0.24, hub: false },
      { x: 0.88, y: 0.18, hub: false },
      { x: 0.92, y: 0.58, hub: false },
      { x: 0.78, y: 0.84, hub: false },
      { x: 0.41, y: 0.42, hub: false },
      { x: 0.65, y: 0.48, hub: false },
    ];

    const connections = [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 9],
      [9, 3],
      [9, 5],
      [5, 6],
      [5, 10],
      [10, 7],
      [10, 8],
      [4, 8],
    ];

    const ambientParticles = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 0.19) % 1,
      y: (i * 0.37) % 1,
      r: 1 + (i % 3) * 0.8,
      speed: 0.00018 + (i % 4) * 0.00009,
      phase: i * 0.8,
    }));

    const packets = connections.map((pair, idx) => ({
      pair,
      progress: (idx * 0.17) % 1,
      speed: 0.0032 + (idx % 3) * 0.0011,
      cyan: idx % 2 === 0,
    }));

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Soft Midnight Architectural Radial Glows
      const tealGlow = ctx.createRadialGradient(
        width * 0.26,
        height * 0.5,
        0,
        width * 0.26,
        height * 0.5,
        width * 0.42
      );
      tealGlow.addColorStop(0, "rgba(20, 184, 166, 0.22)");
      tealGlow.addColorStop(0.55, "rgba(13, 148, 136, 0.08)");
      tealGlow.addColorStop(1, "rgba(6, 18, 36, 0)");
      ctx.fillStyle = tealGlow;
      ctx.fillRect(0, 0, width, height);

      const skyGlow = ctx.createRadialGradient(
        width * 0.78,
        height * 0.28,
        0,
        width * 0.78,
        height * 0.28,
        width * 0.38
      );
      skyGlow.addColorStop(0, "rgba(56, 189, 248, 0.16)");
      skyGlow.addColorStop(0.6, "rgba(14, 165, 233, 0.05)");
      skyGlow.addColorStop(1, "rgba(6, 18, 36, 0)");
      ctx.fillStyle = skyGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle Isometric Hex/Dot Engineering Matrix
      ctx.fillStyle = "rgba(148, 163, 184, 0.12)";
      const gap = width < 640 ? 44 : 38;
      for (let gx = gap * 0.5; gx < width; gx += gap) {
        for (let gy = gap * 0.5; gy < height; gy += gap) {
          ctx.fillRect(gx, gy, 1.25, 1.25);
        }
      }

      // Compute gently drifting node positions
      const pts = hubs.map((h, idx) => ({
        x: h.x * width + Math.sin(t * 0.012 + idx) * (width < 640 ? 4 : 9),
        y: h.y * height + Math.cos(t * 0.01 + idx * 1.3) * (width < 640 ? 4 : 8),
        isOrigin: h.hub,
      }));

      // 3. Curved Fiber-Optic Constellation Arcs
      connections.forEach(([aIdx, bIdx], idx) => {
        const a = pts[aIdx];
        const b = pts[bIdx];
        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5 - (idx % 2 === 0 ? 28 : -24);

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, "rgba(45, 212, 191, 0.35)");
        grad.addColorStop(0.5, "rgba(56, 189, 248, 0.22)");
        grad.addColorStop(1, "rgba(45, 212, 191, 0.12)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.stroke();
      });

      // 4. Travelling Data Light Packets Along Arcs
      packets.forEach((pkt, idx) => {
        if (!prefersReducedMotion) {
          pkt.progress = (pkt.progress + pkt.speed) % 1;
        }
        const a = pts[pkt.pair[0]];
        const b = pts[pkt.pair[1]];
        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5 - (idx % 2 === 0 ? 28 : -24);

        const u = pkt.progress;
        const inv = 1 - u;
        const px = inv * inv * a.x + 2 * inv * u * mx + u * u * b.x;
        const py = inv * inv * a.y + 2 * inv * u * my + u * u * b.y;

        const pg = ctx.createRadialGradient(px, py, 0, px, py, 10);
        pg.addColorStop(0, pkt.cyan ? "rgba(103, 232, 249, 0.95)" : "rgba(94, 234, 212, 0.95)");
        pg.addColorStop(1, "rgba(13, 148, 136, 0)");
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(px, py, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(px, py, 2.1, 0, Math.PI * 2);
        ctx.fill();
      });

      // 5. Constellation Node Beacons
      pts.forEach((p, idx) => {
        const pulse = 0.5 + 0.5 * Math.sin(t * 0.04 + idx);
        if (p.isOrigin) {
          ctx.strokeStyle = `rgba(45, 212, 191, ${0.22 + pulse * 0.35})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 14 + pulse * 10, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = p.isOrigin ? "#5eead4" : "rgba(186, 230, 253, 0.72)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.isOrigin ? 4.2 : 2.6, 0, Math.PI * 2);
        ctx.fill();
      });

      // 6. Floating Ambient Micro-Stars
      const limit = width < 640 ? 18 : ambientParticles.length;
      for (let i = 0; i < limit; i++) {
        const s = ambientParticles[i];
        if (!prefersReducedMotion) {
          s.y = (s.y - s.speed + 1) % 1;
        }
        const alpha = 0.18 + 0.25 * Math.sin(t * 0.03 + s.phase);
        ctx.fillStyle = `rgba(224, 242, 254, ${Math.max(0.08, alpha)})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      t += 1;
      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}

const STATS = [
  { target: 10, suffix: "+", label: "Years Experience" },
  { target: 200, suffix: "+", label: "Web & Apps Delivered" },
  { target: 50, suffix: "+", label: "Brands & Clients Scaled" },
  { target: 99, suffix: "%", label: "Client Satisfaction" },
  { target: 30, suffix: "+", label: "Tech & Marketing Experts" },
  { staticValue: "24/7", label: "Customer Support" },
];

function MetricCard({ item, index, isActive }) {
  const count = useCountUp(item.target || 0, isActive);
  const displayValue = item.staticValue ? item.staticValue : `${count}${item.suffix || ""}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group relative rounded-xl px-2.5 py-4 sm:px-5 sm:py-7 text-center bg-white/95 backdrop-blur-md border border-white/80 shadow-[0_18px_42px_-10px_rgba(2,6,23,0.55)] hover:bg-white hover:border-teal-300 hover:shadow-[0_24px_52px_-10px_rgba(20,184,166,0.32)] hover:-translate-y-1 transition-all duration-250 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-teal-400 via-cyan-400 to-sky-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
      />

      <div className="font-heading text-xl sm:text-3xl md:text-[34px] font-bold text-slate-950 tracking-[-0.02em] tabular-nums leading-none">
        {displayValue}
      </div>
      <div className="text-[11px] sm:text-sm font-semibold text-slate-800 mt-2 sm:mt-2.5 leading-snug">
        {item.label}
      </div>
    </motion.div>
  );
}

function StudioIllustration() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none">
      {/* Ambient Light Halo Behind Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-teal-400/25 via-cyan-300/15 to-sky-400/25 blur-2xl"
      />

      {/* Luminous Showcase Frame */}
      <div className="relative rounded-2xl bg-[#f4f6fb] p-2.5 sm:p-4 border border-white/75 shadow-[0_28px_70px_-15px_rgba(2,6,23,0.62)] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1.5 sm:px-2 pb-2 mb-1 border-b border-slate-200/80">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-slate-800">
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
            <span>Tamil Nadu → Global Delivery</span>
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200/80 px-2 py-0.5 rounded-full">
            Live Studio
          </span>
        </div>

        <img
          src={studioIllustrationImg}
          alt="Team collaborating on digital strategy, design, and global analytics"
          loading="lazy"
          className="w-full h-auto object-contain rounded-xl"
        />
      </div>
    </div>
  );
}

export default function MakeInIndiaStats() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#061224] via-[#0a1d37] to-[#08253a] py-14 sm:py-20 md:py-24 border-y border-teal-400/20"
    >
      {/* Animated Executive Global Network & Fiber-Optic Arcs Canvas */}
      <GlobalNetworkMotionCanvas />

      {/* Subtle Edge Vignette for Executive Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_46%,rgba(3,7,18,0.52)_100%)] z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Side: Framed Studio Collaboration Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <StudioIllustration />
          </motion.div>

          {/* Right Side: Bright Headline + 2x3 Metric Cards */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-[1.16] tracking-[-0.025em] mb-6 sm:mb-8 text-center lg:text-left"
            >
              We Make in Tamil Nadu.
              <br />
              <span className="bg-gradient-to-r from-teal-300 via-cyan-200 to-sky-300 bg-clip-text text-transparent">
                Made for the World
              </span>
            </motion.h2>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 max-w-[540px] mx-auto lg:mx-0">
              {STATS.map((item, idx) => (
                <MetricCard
                  key={item.label}
                  item={item}
                  index={idx}
                  isActive={inView}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
