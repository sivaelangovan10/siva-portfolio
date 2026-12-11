import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import ProfileImage from "./ProfileImage.jsx";
import PlaceholderBadge from "./PlaceholderBadge.jsx";
import { FiDownload } from "react-icons/fi";
import { about, site } from "../data/site.js";

function InfoBlock({ title, text, placeholder }) {
  return (
    <div className="glass p-5">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-base font-semibold">{title}</h3>
        {placeholder && <PlaceholderBadge />}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
    </div>
  );
}

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid items-start gap-10 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr]">
        <Reveal className="mx-auto w-full max-w-xs md:max-w-none">
  <img
    src="/images/about-profile.png"
    alt="Siva - Full Stack Developer"
    className="block h-auto w-full rounded-2xl object-cover"
  />
</Reveal>
        <div>
          <Reveal delay={0.1}>
            <p className="text-xl font-medium leading-relaxed text-white">
              Hi, I am {site.name}, a {site.title}.
            </p>
            <p className="mt-4 max-w-prose leading-relaxed text-slate-300">{about.description}</p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Reveal delay={0.15} className="sm:col-span-2">
              <InfoBlock title="Technical focus" text={about.technicalFocus} />
            </Reveal>
            <Reveal delay={0.2}>
              <InfoBlock title="Development interests" text={about.interests.text} placeholder={about.interests.placeholder} />
            </Reveal>
            <Reveal delay={0.25}>
              <InfoBlock title="Career goals" text={about.goals.text} placeholder={about.goals.placeholder} />
            </Reveal>
          </div>

         {/* <Reveal delay={0.3} className="mt-8">
            {site.cvUrl ? (
              <a href={site.cvUrl} download className="btn btn-primary">
                <FiDownload aria-hidden="true" /> Download CV
              </a>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" disabled className="btn">
                  <FiDownload aria-hidden="true" /> Download CV
                </button>
                <PlaceholderBadge>CV not added yet</PlaceholderBadge>
              </div>
            )}
          </Reveal>*/}
        </div>
      </div>
    </Section>
  );
}
