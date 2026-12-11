import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import PlaceholderBadge from "./PlaceholderBadge.jsx";
import CopyEmailButton from "./CopyEmailButton.jsx";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiExternalLink, FiMail } from "react-icons/fi";
import { emailPlaceholder, site } from "../data/site.js";

const icons = { github: FaGithub, linkedin: FaLinkedinIn };

function LinkCard({ link, delay }) {
  const Icon = icons[link.id] ?? FiExternalLink;
  return (
    <Reveal as="li" delay={delay} className="list-none">
      <div className="glass glass-hover flex h-full flex-col gap-3 p-6">
        <div className="flex items-center gap-3">
          <Icon aria-hidden="true" className="h-6 w-6 text-glow-300" />
          <h3 className="text-lg font-semibold">{link.label}</h3>
          {!link.url && <PlaceholderBadge />}
        </div>
        {link.url ? (
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-sm text-slate-300 underline decoration-glow-400/40 underline-offset-4 hover:text-white"
          >
            {link.display ?? link.url}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <p className="text-sm text-slate-400">Add your {link.label} URL in src/data/site.js</p>
        )}
      </div>
    </Reveal>
  );
}

export default function Contact() {
  const links = [...site.social, ...site.otherLinks];

  return (
    <Section id="contact" title="Contact" intro="The best way to reach me is by email or through my professional profiles.">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Reveal as="li" className="list-none">
          <div className="glass glass-hover flex h-full flex-col gap-3 p-6">
            <div className="flex items-center gap-3">
              <FiMail aria-hidden="true" className="h-6 w-6 text-glow-300" />
              <h3 className="text-lg font-semibold">Email</h3>
              {!site.email && <PlaceholderBadge />}
            </div>
            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                className="break-all text-sm text-slate-300 underline decoration-glow-400/40 underline-offset-4 hover:text-white"
              >
                {site.email}
              </a>
            ) : (
              <p className="break-all text-sm text-slate-400">{emailPlaceholder}</p>
            )}
            <div className="mt-auto pt-2">
              <CopyEmailButton email={site.email} />
            </div>
          </div>
        </Reveal>
        {links.map((link, i) => (
          <LinkCard key={link.id} link={link} delay={(i + 1) * 0.1} />
        ))}
      </ul>
    </Section>
  );
}
