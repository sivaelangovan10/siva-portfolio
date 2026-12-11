import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { sections } from "../data/navigation.js";
import { site } from "../data/site.js";
import { scrollToSection } from "../utils/scroll.js";

export default function MobileNav({ active }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (id, e) => {
    setOpen(false);
    scrollToSection(id, e);
  };

  return (
    <div className="lg:hidden">
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-glow-300/10 bg-ink-950/80 px-5 backdrop-blur-md">
        <a
          href="#home"
          onClick={(e) => go("home", e)}
          aria-label={`${site.name}, back to home`}
          className="font-display text-lg font-semibold text-white"
        >
          {site.initials}
        </a>
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 text-white"
        >
          {open ? <FiX aria-hidden="true" className="h-6 w-6" /> : <FiMenu aria-hidden="true" className="h-6 w-6" />}
        </button>
      </header>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Primary"
          className="fixed inset-0 z-40 overflow-y-auto bg-ink-950/95 px-6 pb-10 pt-24 backdrop-blur-lg"
        >
          <ul className="mx-auto flex max-w-sm flex-col gap-2">
            {sections.map(({ id, label, Icon }, index) => (
              <li key={id}>
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={`#${id}`}
                  onClick={(e) => go(id, e)}
                  aria-current={active === id ? "location" : undefined}
                  className={`flex min-h-[52px] items-center gap-4 rounded-xl border px-4 text-base font-medium ${
                    active === id
                      ? "border-glow-400/50 bg-electric-500/15 text-glow-300"
                      : "border-white/10 text-slate-200"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
