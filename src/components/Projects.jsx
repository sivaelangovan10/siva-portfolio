import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import ProjectImage from "./ProjectImage.jsx";
import ProjectLinkButton from "./ProjectLinkButton.jsx";
import PlaceholderBadge from "./PlaceholderBadge.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const project = projects[index];

  return (
    <Section id="projects" title="Projects" intro="A closer look at the work I have built.">
      <Reveal>
        <div role="group" aria-label="Select a project" className="mb-6 flex flex-wrap gap-2">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={i === index}
              aria-controls="project-panel"
              onClick={() => setIndex(i)}
              className={`min-h-[44px] rounded-xl border px-4 text-sm font-medium transition ${
                i === index
                  ? "border-glow-400/60 bg-electric-500/20 text-white shadow-glow"
                  : "border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {p.placeholder ? `Project ${i + 1}` : p.title.split(" ")[0]}
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div id="project-panel" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.article
              key={project.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="glass grid overflow-hidden lg:grid-cols-[1.15fr_1fr]"
            >
            
<div className="h-[280px] w-full overflow-hidden border-b border-white/10 sm:h-[360px] lg:h-full lg:min-h-[420px] lg:border-b-0 lg:border-r">
  <ProjectImage
    src={project.image}
    alt={project.imageAlt}
  />
</div>

              <div className="flex flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-semibold">{project.title}</h3>
                  {project.placeholder && <PlaceholderBadge />}
                </div>
                <p className="mt-3 leading-relaxed text-slate-300">{project.summary}</p>

                <h4 className="mt-6 text-sm font-semibold text-white">Technologies used</h4>
                {project.technologies.length > 0 ? (
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2">
                    <PlaceholderBadge>Add technologies in projects.js</PlaceholderBadge>
                  </p>
                )}

                <h4 className="mt-6 text-sm font-semibold text-white">Main features</h4>
                {project.features.length > 0 ? (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2">
                    <PlaceholderBadge>Add features in projects.js</PlaceholderBadge>
                  </p>
                )}

                <div className="mt-8 flex flex-wrap gap-3 pt-2">
                  <ProjectLinkButton kind="demo" url={project.liveUrl} projectTitle={project.title} />
                  <ProjectLinkButton kind="github" url={project.githubUrl} projectTitle={project.title} />
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}
