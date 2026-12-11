import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import PlaceholderBadge from "./PlaceholderBadge.jsx";
import { experience } from "../data/experience.js";

export default function Experience() {
  return (
    {/*<Section id="experience" title="Experience">
      {experience.length === 0 ? (
        <p className="text-slate-400">No experience has been added yet.</p>
      ) : (
        <ol className="relative ml-3 border-l border-glow-300/20">
          {experience.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.1} className="relative mb-10 list-none pl-8 last:mb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-glow-400 shadow-[0_0_14px_rgba(34,211,238,0.8)]"
              />
              <article className="glass glass-hover p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-lg font-semibold">{item.role}</h3>
                  {item.placeholder && <PlaceholderBadge />}
                </div>
                <p className="mt-1 text-sm text-glow-300">{item.organization}</p>
                <p className="text-sm text-slate-400">{item.period}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      )}
    </Section>*/}
  );
}
