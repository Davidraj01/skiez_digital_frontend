import React, { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

function ToolLogoTile({ tool, index }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = tool.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group relative bg-white rounded-2xl px-5 py-6 border border-slate-200/80 shadow-[0_12px_30px_-10px_rgba(15,23,42,0.08)] hover:shadow-[0_22px_44px_-12px_rgba(13,148,136,0.22)] hover:border-teal-300/90 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Top Hover Accent Strip */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-teal-500 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"
      />

      {/* Elevated Pedestal Icon Container */}
      <div className="relative w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-3.5 shadow-inner group-hover:bg-gradient-to-br group-hover:from-teal-50 group-hover:to-cyan-50 group-hover:border-teal-200 group-hover:scale-110 transition-all duration-300">
        {Icon ? (
          <Icon
            className="w-7 h-7 text-slate-700 group-hover:text-teal-600 transition-colors"
            aria-hidden="true"
          />
        ) : !imgFailed && tool.logo ? (
          <img
            src={tool.logo}
            alt={tool.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-8 h-8 object-contain transition-transform duration-300"
          />
        ) : (
          <span className="text-sm font-bold text-teal-700">
            {tool.name?.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>

      {/* Tool Name */}
      <span className="text-[14.5px] font-bold text-slate-950 group-hover:text-teal-700 tracking-tight transition-colors">
        {tool.name}
      </span>

      {/* Subtle Verified Stack Indicator */}
      <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
        <span>{tool.role || "Verified Stack"}</span>
      </span>
    </motion.div>
  );
}

/**
 * Balanced, Webnexs-inspired elevated pedestal cards for Tooling & Partners.
 */
export default function ToolingPartnersShowcase({
  eyebrow = "Tooling & Partners",
  heading = "Trusted Platforms We Build & Scale With",
  tools = [],
}) {
  const count = tools.length;
  const gridClass =
    count === 5
      ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 max-w-5xl mx-auto"
      : count === 4
      ? "grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 max-w-4xl mx-auto"
      : count === 6
      ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 max-w-6xl mx-auto"
      : "flex flex-wrap items-stretch justify-center gap-4 sm:gap-5 max-w-5xl mx-auto [&>*]:min-w-[155px] sm:[&>*]:min-w-[175px]";

  return (
    <section className="py-14 sm:py-16 border-t border-slate-100 bg-[#f4f6fb]/75 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200/80 shadow-sm text-[11px] font-bold uppercase tracking-[0.14em] text-teal-700 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
          <span>{eyebrow}</span>
        </div>

        {heading && (
          <h4 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-9">
            {heading}
          </h4>
        )}

        <div className={clsx(gridClass)}>
          {tools.map((t, i) => (
            <ToolLogoTile key={t.key || t.name || i} tool={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
