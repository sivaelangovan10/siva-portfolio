import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "../data/site.js";

export default function Loader({ onDone }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(onDone, reduce ? 400 : 1900);
    return () => clearTimeout(timer);
  }, [onDone, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-ink-950"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="status"
    >
      <span className="sr-only">Loading portfolio</span>
      <div className="text-center" aria-hidden="true">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.9, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-display text-6xl font-semibold text-white drop-shadow-[0_0_24px_rgba(34,211,238,0.55)]"
        >
          {site.initials}
        </motion.div>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-3 text-sm tracking-wide text-slate-400"
        >
          {site.name}
        </motion.p>
        <div className="mx-auto mt-6 h-px w-40 overflow-hidden bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-electric-500 to-glow-400"
            initial={reduce ? false : { x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
