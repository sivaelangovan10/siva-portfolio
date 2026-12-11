
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp
} from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { site } from "../data/site.js";

const icons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
  email: FiMail
};

export default function SocialLinks({ className = "" }) {
  const links = [...site.social, ...site.otherLinks].filter(
    (link) => link.url
  );

  if (links.length === 0) return null;

  return (
    <ul
      className={`flex flex-wrap gap-4 ${className}`}
      aria-label="Social links"
    >
      {links.map(({ id, label, url }) => {
        const Icon = icons[id];

        if (!Icon) return null;

        return (
          <li key={id}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="
                grid h-12 w-12 place-items-center
                rounded-xl
                border border-white/10
                bg-white/5
                text-slate-200
                transition-all duration-300
                hover:-translate-y-1
                hover:border-violet-400
                hover:bg-violet-500/10
                hover:text-violet-300
              "
            >
              <Icon className="h-5 w-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
