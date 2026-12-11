
import { useState } from "react";
import { FiImage } from "react-icons/fi";
import PlaceholderBadge from "./PlaceholderBadge.jsx";

export default function ProjectImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div className="flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#15152B] via-[#17132B] to-[#211638] p-2 sm:p-3">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="block h-full w-full object-contain object-center"
        />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-ink-800/70 p-6 text-center">
      <FiImage aria-hidden="true" className="h-12 w-12 text-slate-500" />
      <PlaceholderBadge>Screenshot placeholder</PlaceholderBadge>
      <p className="text-sm text-slate-400">
        Add an image in public/projects and set it in src/data/projects.js
      </p>
    </div>
  );
}
