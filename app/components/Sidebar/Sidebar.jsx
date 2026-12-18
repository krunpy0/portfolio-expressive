"use client";

import { asset } from "../../asset";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Window from "../Window";
import styles from "./Sidebar.module.css";

const pages = [["/", "home"], ["/projects", "projects"], ["/about", "about me"]];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <aside className={styles.profile} aria-label="Profile">
      <Link prefetch={false} href="/" className={styles.avatar} aria-label="krunpy homepage">
        <img src={asset("/art/avatar.png")} width="237" height="237" alt="" />
      </Link>
      <div className={styles.bio}>
        <p className={styles.name}>krunpy</p>
        <a className={styles.handle} href="https://github.com/krunpy0">@krunpy0</a>
        <p>Miass, RU</p>
      </div>
      <nav className={styles.nav} aria-label="Portfolio">
        {pages.filter(([path]) => path !== (pathname.replace(/\/$/, "") || "/")).map(([path, label]) =>
          <Link prefetch={false} href={path} key={path}>{label}</Link>
        )}
      </nav>
      <div className={styles.art}>
        <button className={styles.badge} onClick={() => setOpen(true)} aria-label="Uninstall Chrome (easter egg)">
          <img src={asset("/art/web-badge.png")} alt="Uninstall Chrome" width="237" height="32" />
        </button>
        <div className={styles.glyphs} aria-hidden="true">
          {["orbit", "eye", "star"].map(icon => <img key={icon} src={asset(`/art/glyph-${icon}.png`)} alt="" />)}
        </div>
      </div>
      {open && <Window title="uninstall.exe" onClose={() => setOpen(false)}>
        <div className="message">
          <p>Nice try. I’m just a website.</p>
          <p>Your browser is safe.</p>
          <button className="bevel" onClick={() => setOpen(false)}>OK</button>
        </div>
      </Window>}
    </aside>
  );
}
