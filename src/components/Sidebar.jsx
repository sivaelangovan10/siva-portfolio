import { motion } from "framer-motion";
import { sections } from "../data/navigation.js";
import { site } from "../data/site.js";
import { scrollToSection } from "../utils/scroll.js";

export default function Sidebar({ active }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[92px] lg:block">
      <nav
        aria-label="Primary"
        className="flex h-full flex-col items-center gap-6 border-r border-glow-300/10 bg-ink-950/70 py-6 backdrop-blur-md"
      >
        <a
          href="#home"
          onClick={(e) => scrollToSection("home", e)}
          aria-label={`${site.name}, back to home`}
          className="grid h-11 w-11 place-items-center rounded-xl border border-glow-400/40 font-display text-sm font-semibold text-white shadow-glow"
        >
          {site.initials}
        </a>
        <ul className="flex flex-1 flex-col justify-center gap-1">
          {sections.map(({ id, label, Icon }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => scrollToSection(id, e)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex w-[76px] flex-col items-center gap-1 rounded-xl px-1 py-2.5 transition-colors ${
                    isActive ? "text-glow-300" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-electric-500/15 shadow-glow"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Icon aria-hidden="true" className="relative h-5 w-5" />
                  <span className="relative text-[11px] font-medium">{label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
