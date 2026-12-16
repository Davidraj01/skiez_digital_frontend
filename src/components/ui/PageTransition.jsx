import React from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useLocation, useOutlet } from "react-router-dom";

/**
 * Hardware-accelerated scroll reading progress bar pinned to the top edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed inset-x-0 top-0 h-[3px] z-[100002] bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-400 pointer-events-none"
    />
  );
}

/**
 * Smooth animated route transition wrapper using React Router's useOutlet()
 * so outgoing and incoming pages glide cleanly without abrupt jumps.
 */
export function AnimatedOutlet() {
  const location = useLocation();
  const outlet = useOutlet();

  return (
    <AnimatePresence mode="wait" initial={false}>
      {outlet && (
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {outlet}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
