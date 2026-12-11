
import { motion, useReducedMotion } from "framer-motion";

export default function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[32rem]">

      {/* Violet background glow */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.25),transparent_70%)] blur-xl"
      />

      {/* Developer illustration */}
      <motion.div
        className="relative z-10 h-full w-full"
        initial={reduce ? false : { opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        style={{ willChange: reduce ? "auto" : "transform" }}
      >
        <motion.img
  src="/images/developer-hero.png"
  alt="Developer working at a computer"
  className="relative z-10 block h-auto w-full rounded-[20px]"
  animate={reduce ? undefined : { y: [0, -12, 0] }}
  transition={
    reduce
      ? undefined
      : {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }
  }
  draggable="false"
/>
      </motion.div>

    </div>
  );
}
