import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";

/**
 * Creative architectural feature cards with layered dark-to-teal vector emblems,
 * ghost numeric watermarks, diagonal sheen on hover, and animated bottom accent bars.
 */
export default function CreativeFeatureGrid({
  items = [],
  columns = 3,
  variant = "light",
}) {
  const gridCols =
    columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : columns === 5
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      : columns === 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-3";

  return (
    <div className={clsx("grid gap-6", gridCols)}>
      {items.map((item, idx) => {
        const Icon = item.icon;
        const numberLabel = String(idx + 1).padStart(2, "0");

        return (
          <motion.article
            key={item.title || idx}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.07 }}
            className={clsx(
              "group relative rounded-[22px] p-6 sm:p-7 border transition-all duration-300 overflow-hidden flex flex-col justify-between",
              variant === "tinted"
                ? "bg-white/95 backdrop-blur-sm border-teal-100 shadow-[0_14px_36px_-14px_rgba(13,148,136,0.16)] hover:shadow-[0_24px_50px_-14px_rgba(13,148,136,0.28)] hover:border-teal-300 hover:-translate-y-1.5"
                : "bg-white border-slate-200/80 shadow-[0_14px_36px_-14px_rgba(15,23,42,0.1)] hover:shadow-[0_24px_50px_-14px_rgba(13,148,136,0.24)] hover:border-teal-300 hover:-translate-y-1.5"
            )}
          >
            {/* Subtle Architectural Dot Pattern (Top Right) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 w-36 h-36 opacity-[0.45] group-hover:opacity-75 transition-opacity"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1.5px 1.5px, rgba(20,184,166,0.25) 1.5px, transparent 0)",
                backgroundSize: "14px 14px",
                maskImage: "radial-gradient(circle at top right, black, transparent 72%)",
                WebkitMaskImage:
                  "radial-gradient(circle at top right, black, transparent 72%)",
              }}
            />

            {/* Diagonal Glass Sheen Sweep on Hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-teal-400/[0.06] to-transparent skew-x-[-18deg]"
            />

            <div className="relative z-10">
              {/* Top Row: Layered Dark-to-Teal Emblem + Ghost Index Watermark */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="relative inline-flex items-center justify-center">
                  {/* Outer Dashed Orbital Halo */}
                  <span
                    aria-hidden="true"
                    className="absolute -inset-1.5 rounded-[18px] border border-dashed border-teal-400/40 opacity-60 group-hover:opacity-100 group-hover:rotate-6 transition-all duration-500"
                  />
                  {/* Main Emblem Container */}
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 text-teal-300 flex items-center justify-center shadow-lg shadow-slate-950/15 group-hover:from-teal-500 group-hover:via-teal-500 group-hover:to-cyan-400 group-hover:text-slate-950 group-hover:shadow-teal-500/30 group-hover:scale-105 transition-all duration-300">
                    {Icon ? (
                      <Icon className="w-6 h-6" strokeWidth={1.8} />
                    ) : null}
                  </div>
                  {/* Floating Corner Spark Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-teal-400 border-2 border-white shadow-sm group-hover:scale-125 group-hover:bg-cyan-300 transition-transform duration-300"
                  />
                </div>

                {/* Large Ghost Watermark Number */}
                <span
                  aria-hidden="true"
                  className="text-4xl font-black tracking-tighter text-slate-100 group-hover:text-teal-50 transition-colors select-none leading-none"
                >
                  {numberLabel}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-[19px] font-bold text-slate-950 tracking-tight group-hover:text-teal-700 transition-colors leading-snug">
                {item.title}
              </h3>

              <p className="text-sm text-slate-800 mt-2.5 leading-relaxed">
                {item.desc || item.text}
              </p>
            </div>

            {/* Bottom Animated Accent Bar + Optional CTA */}
            <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="h-1 w-10 rounded-full bg-teal-500/35 group-hover:w-20 group-hover:bg-gradient-to-r group-hover:from-teal-500 group-hover:to-cyan-400 transition-all duration-400" />

              {item.ctaLabel && item.ctaHref ? (
                <Link
                  to={item.ctaHref}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800 group/link shrink-0"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </Link>
              ) : (
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 group-hover:text-teal-600 transition-colors">
                  Core Pillar
                </span>
              )}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
