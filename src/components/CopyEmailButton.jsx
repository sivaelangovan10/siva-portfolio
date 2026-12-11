import { useEffect, useRef, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

async function writeToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(area);
  if (!ok) throw new Error("Copy failed");
}

export default function CopyEmailButton({ email }) {
  const [status, setStatus] = useState("idle");
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await writeToClipboard(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2200);
  };

  let label = "Copy email";
  if (!email) label = "Add your email to enable copy";
  else if (status === "copied") label = "Copied";
  else if (status === "error") label = "Copy failed, select the address manually";

  return (
    <>
      <button type="button" onClick={copy} disabled={!email} className="btn btn-secondary">
        {status === "copied" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
        {label}
      </button>
      <span role="status" className="sr-only">
        {status === "copied" ? "Email address copied to clipboard" : ""}
      </span>
    </>
  );
}
