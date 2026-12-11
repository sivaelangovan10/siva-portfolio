import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Particles from "./Particles.jsx";
import { useMediaQuery } from "../hooks/useMediaQuery.js";

export default function Background() {
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const { scrollYProgress } = useScroll();
  const yBlue = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const yCyan = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const rich = isDesktop && !reduce;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(47,107,255,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(34,211,238,0.12),transparent_50%)]" />
      <motion.div style={rich ? { y: yBlue } : undefined} className="absolute -left-40 -top-20">
        <div className="mesh-blob mesh-blue" />
      </motion.div>
      <motion.div style={rich ? { y: yCyan } : undefined} className="absolute -bottom-40 -right-32">
        <div className="mesh-blob mesh-cyan" />
      </motion.div>
      <div className="grid-overlay" />
      {rich && <Particles />}
    </div>
  );
}
