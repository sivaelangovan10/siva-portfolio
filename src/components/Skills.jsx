import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import PlaceholderBadge from "./PlaceholderBadge.jsx";
import { skillCategories } from "../data/skills.js";

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="The technologies I use across the front end, back end and database.">
      <ul className="grid gap-6 md:grid-cols-2">
        {skillCategories.map((category, i) => (
          <Reveal as="li" key={category.id} delay={(i % 2) * 0.1} className="list-none">
            <article className="glass glass-hover h-full p-6">
              <h3 className="text-lg font-semibold">{category.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-3">
                {category.items.map(({ name, Icon, placeholder }) => (
                  <li
                    key={name}
                    className={`chip ${placeholder ? "border-dashed !border-amber-300/40 !text-amber-200" : ""}`}
                  >
                    <Icon aria-hidden="true" className={placeholder ? "h-5 w-5" : "h-5 w-5 text-glow-300"} />
                    {name}
                    {placeholder && <PlaceholderBadge />}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
