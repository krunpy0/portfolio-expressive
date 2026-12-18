"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const github = "https://github.com/krunpy0";
const email = "maksimglinin17984@gmail.com";
const discord = "@dolbaeb6.w";

export function External({ href, children }) {
  return (
    <a className="external" href={href} target="_blank" rel="noopener noreferrer">
      <span>{children}</span> <span aria-hidden="true">↗</span>
    </a>
  );
}

export function Contacts({ full = false }) {
  const [status, setStatus] = useState("");
  const timeout = useRef();
  useEffect(() => () => clearTimeout(timeout.current), []);

  async function copyDiscord() {
    try {
      await navigator.clipboard.writeText(discord.slice(1));
      setStatus("copied!");
    } catch {
      setStatus("copy manually");
    }
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setStatus(""), 2200);
  }

  return (
    <div className={full ? "contacts full" : "contacts"}>
      <External href={github}>github</External>
      <External href="https://t.me/krunpy">telegram</External>
      <External href={`mailto:${email}`}>{full ? email : "email"}</External>
      <button className="copy" onClick={copyDiscord} title="Copy Discord username" aria-live="polite">
        discord: {status === "copied!" ? status : discord}
        {status === "copy manually" && " (copy manually)"}
      </button>
    </div>
  );
}

export function ProjectLinks({ project, details = false }) {
  return (
    <div className="links">
      {project.url && <External href={project.url}>{project.role === "contributor" ? "open bot" : "visit"}</External>}
      <External href={project.repo ?? `${github}/${project.slug}`}>github</External>
      {details && <Link prefetch={false} href={`/projects/${project.slug}`}>read more →</Link>}
    </div>
  );
}
