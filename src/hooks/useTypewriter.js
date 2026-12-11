import { useEffect, useState } from "react";

/** Types and deletes the given phrases. Pass a stable (module-level) phrases array. */
export function useTypewriter(phrases, { enabled = true, typeMs = 70, deleteMs = 35, holdMs = 1600 } = {}) {
  const [text, setText] = useState(enabled ? "" : phrases[0]);

  useEffect(() => {
    if (!enabled) {
      setText(phrases[0]);
      return undefined;
    }
    let phraseIndex = 0;
    let charCount = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const full = phrases[phraseIndex];
      charCount += deleting ? -1 : 1;
      setText(full.slice(0, charCount));
      let delay = deleting ? deleteMs : typeMs;
      if (!deleting && charCount === full.length) {
        deleting = true;
        delay = holdMs;
      } else if (deleting && charCount === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 350;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [phrases, enabled, typeMs, deleteMs, holdMs]);

  return text;
}
