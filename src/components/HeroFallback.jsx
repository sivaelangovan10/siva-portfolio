/** Static SVG composition used on mobile, reduced motion, no WebGL, or while the 3D scene loads. */
export default function HeroFallback() {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label="Abstract illustration of glowing rings around code brackets"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="hf-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f6bff" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <radialGradient id="hf-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.35" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="190" fill="url(#hf-glow)" />
      <circle cx="200" cy="200" r="150" fill="none" stroke="url(#hf-grad)" strokeWidth="1.5" opacity="0.7" />
      <circle cx="200" cy="200" r="115" fill="none" stroke="#4f8cff" strokeWidth="1" strokeDasharray="4 8" opacity="0.7" />
      <ellipse cx="200" cy="200" rx="165" ry="55" fill="none" stroke="#67e8f9" strokeWidth="1" opacity="0.6" transform="rotate(-25 200 200)" />
      <polygon points="200,120 270,160 270,240 200,280 130,240 130,160" fill="rgba(18,34,68,0.7)" stroke="url(#hf-grad)" strokeWidth="2" />
      <path d="M176 175 L150 200 L176 225" fill="none" stroke="#67e8f9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M224 175 L250 200 L224 225" fill="none" stroke="#4f8cff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M208 170 L192 230" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <circle cx="338" cy="140" r="5" fill="#67e8f9" />
      <circle cx="70" cy="250" r="4" fill="#4f8cff" />
      <circle cx="300" cy="320" r="3" fill="#67e8f9" />
    </svg>
  );
}
