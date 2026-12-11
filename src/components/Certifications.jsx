import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import PlaceholderBadge from "./PlaceholderBadge.jsx";
import { FiAward, FiExternalLink } from "react-icons/fi";
import { certifications } from "../data/certifications.js";

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal as="li" key={cert.id} delay={(i % 3) * 0.1} className="list-none">
            <article className="glass glass-hover flex h-full flex-col p-6">
              <FiAward aria-hidden="true" className="h-8 w-8 text-glow-300" />
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <h3 className="text-lg font-semibold">{cert.name}</h3>
                {cert.placeholder && <PlaceholderBadge />}
              </div>
              <p className="mt-1 text-sm text-glow-300">{cert.issuer}</p>
              <p className="text-sm text-slate-400">{cert.date}</p>
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-glow-300 hover:text-white"
                >
                  View credential <FiExternalLink aria-hidden="true" />
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
