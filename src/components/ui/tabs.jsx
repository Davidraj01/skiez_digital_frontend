import React, { createContext, useContext } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const TabsContext = createContext({
  value: "",
  onValueChange: () => {},
  layoutId: "shadcn-tab-pill",
});

export function Tabs({
  value,
  onValueChange,
  layoutId = "shadcn-tab-pill",
  className,
  children,
}) {
  return (
    <TabsContext.Provider value={{ value, onValueChange, layoutId }}>
      <div className={cn("w-full", className)}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ className, children }) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex items-center rounded-xl bg-slate-100/90 p-1 border border-slate-200/70",
        className
      )}
    >
      {children}
    </div>
  );
}

export function TabsTrigger({ value, className, children }) {
  const ctx = useContext(TabsContext);
  const isActive = ctx.value === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      onClick={() => ctx.onValueChange?.(value)}
      className={cn(
        "relative px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500",
        isActive ? "text-slate-950" : "text-slate-600 hover:text-slate-950",
        className
      )}
    >
      {isActive && (
        <motion.span
          layoutId={ctx.layoutId}
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
          className="absolute inset-0 rounded-lg bg-white shadow-sm border border-slate-200/60"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-1.5">
        {children}
      </span>
    </button>
  );
}
