import { FiExternalLink, FiGithub } from "react-icons/fi";

export default function ProjectLinkButton({ url, kind, projectTitle }) {
  const isDemo = kind === "demo";
  const label = isDemo ? "Live Demo" : "GitHub";
  const Icon = isDemo ? FiExternalLink : FiGithub;

  if (!url) {
    return (
      <button type="button" disabled className="btn">
        <Icon aria-hidden="true" /> {label} (not added)
      </button>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} for ${projectTitle} (opens in a new tab)`}
      className={`btn ${isDemo ? "btn-primary" : "btn-secondary"}`}
    >
      <Icon aria-hidden="true" /> {label}
    </a>
  );
}
