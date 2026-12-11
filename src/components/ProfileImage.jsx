import { useState } from "react";
import { FiUser } from "react-icons/fi";
import PlaceholderBadge from "./PlaceholderBadge.jsx";
import { site } from "../data/site.js";

/** Shows the profile photo when supplied, otherwise a clearly labelled placeholder. */
export default function ProfileImage({ className = "" }) {
  const [failed, setFailed] = useState(false);

  if (site.profilePhoto && !failed) {
    return (
      <img
        src={site.profilePhoto}
        alt={`Portrait of ${site.name}`}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full rounded-2xl object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-amber-300/40 bg-ink-800/60 p-6 text-center ${className}`}
    >
      <FiUser aria-hidden="true" className="h-16 w-16 text-slate-500" />
      <PlaceholderBadge>Profile photo placeholder</PlaceholderBadge>
      <p className="text-sm text-slate-400">Set profilePhoto in src/data/site.js</p>
    </div>
  );
}
