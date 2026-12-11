
import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import HeroVisual from "./HeroVisual.jsx";
import SocialLinks from "./SocialLinks.jsx";
import { useMediaQuery } from "../hooks/useMediaQuery.js";
import { site, about } from "../data/site.js";
import { scrollToSection } from "../utils/scroll.js";

export default function Hero() {
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const ref = useRef(null);

  const [introIndex, setIntroIndex] = useState(0);

  // Change intro phrase every 2.5 seconds
  useEffect(() => {
    if (reduce || !site.intro?.length) return;

    const interval = setInterval(() => {
      setIntroIndex((prev) => (prev + 1) % site.intro.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [reduce]);

  // Hero parallax animation
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const visualY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const parallax = !reduce && isDesktop;

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]"
      />

      {/* Main container */}
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-28 sm:px-10 lg:grid-cols-2 lg:gap-16">
        {/* Left content */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          {/* Greeting */}
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            {site.name}
          </h1>

          {/* Professional title */}
          <p className="mt-4 text-xl font-semibold text-violet-400 sm:text-2xl">
            {site.title}
          </p>

          {/* Existing description from about.description in site.js */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {about.description}
          </p>

          {/* Animated intro phrases */}
          <p className="mt-5 min-h-8 text-base text-slate-300 sm:text-lg">
            I work on{" "}
            <span className="inline-grid align-bottom">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={introIndex}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="col-start-1 row-start-1 font-semibold text-cyan-400"
                >
                  {site.intro?.[introIndex] || site.intro?.[0]}
                </motion.span>
              </AnimatePresence>
            </span>
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-7 py-3 font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:-translate-y-1 hover:shadow-violet-700/30"
            >
              View My Work
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="rounded-lg border border-slate-600 px-7 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
            </button>
          </div>

          {/* Social links */}
          <div className="mt-8 flex justify-center lg:justify-start">
            <SocialLinks />
          </div>
        </motion.div>

        {/* Right visual */}
        <motion.div
          style={parallax ? { y: visualY } : undefined}
          initial={reduce ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
         className="order-2 mx-auto w-full max-w-md lg:order-2 lg:max-w-none"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
