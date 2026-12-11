import { FiArrowUp } from "react-icons/fi";
import SocialLinks from "./SocialLinks.jsx";
import PlaceholderBadge from "./PlaceholderBadge.jsx";
import { sections } from "../data/navigation.js";
import { emailPlaceholder, site } from "../data/site.js";
import { scrollToSection, scrollToTop } from "../utils/scroll.js";

export default function Footer() {
  return (
    <footer className="border-t border-glow-300/10 bg-ink-950/80 px-6 py-14 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold text-white">{site.name}</p>
          <p className="mt-1 text-sm text-glow-300">{site.title}</p>
          <div className="mt-5 text-sm text-slate-400">
            {site.email ? (
              <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-white">
                {site.email}
              </a>
            ) : (
              <span className="inline-flex flex-wrap items-center gap-2">
                {emailPlaceholder} <PlaceholderBadge />
              </span>
            )}
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-white">Quick links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => scrollToSection(id, e)}
                  className="inline-block py-1 text-slate-400 hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Find me online</h2>
          <SocialLinks className="mt-4" />
          {site.social.some((l) => !l.url) && (
            <p className="mt-3 text-xs text-slate-500">More links appear here once they are added in site.js.</p>
          )}
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 px-4 text-sm text-slate-300 transition hover:border-glow-400/60 hover:text-white"
        >
          <FiArrowUp aria-hidden="true" /> Back to top
        </button>
      </div>
    </footer>
  );
}
