"use client";

import Link from "next/link";
import Sidebar from "../Sidebar/Sidebar";
import styles from "./Layout.module.css";

export default function Layout({ title, repeat = 0, header, children }) {
  const home = title === "krunpy";
  return (
    <div className={`${styles.page} ${home ? styles.home : styles.inside}`}>
      <div className={styles.collage} aria-hidden="true" />
      <header className={styles.header}>
        <h1 className={repeat ? styles.masthead : styles.detail} aria-label={title}>
          {title.slice(0, -1)}<strong aria-hidden="true">{title.at(-1).repeat(repeat || 1)}</strong>
        </h1>
        {header}
      </header>
      <div className={styles.columns}>
        <Sidebar />
        <main id="main" tabIndex="-1">{children}</main>
      </div>
      <footer className={styles.footer}>
        <span>© krunpy</span>
        <nav aria-label="Footer">
          {home ? <Link prefetch={false} href="/about">about me</Link> : <Link prefetch={false} href="/">← home</Link>}
          <button className={styles.top} onClick={() => window.scrollTo(0, 0)}>back to top ↑</button>
        </nav>
      </footer>
    </div>
  );
}
