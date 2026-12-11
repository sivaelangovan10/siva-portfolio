import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import PlaceholderBadge from "./PlaceholderBadge.jsx";
import { FiBookOpen } from "react-icons/fi";
import { education } from "../data/education.js";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="grid gap-6 md:grid-cols-2">
        {education.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 0.1} className="list-none">
            <article className="glass glass-hover flex h-full gap-4 p-6">
              <FiBookOpen aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-glow-300" />
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-lg font-semibold">{item.degree}</h3>
                  {item.placeholder && <PlaceholderBadge />}
                </div>
                <p className="mt-1 text-sm text-glow-300">{item.institution}</p>
                <p className="text-sm text-slate-400">{item.period}</p>
                {item.details && <p className="mt-3 text-sm text-slate-300">{item.details}</p>}
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
