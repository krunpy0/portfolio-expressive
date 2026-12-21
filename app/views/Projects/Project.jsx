"use client";

import { asset } from "../../asset";
import { useState } from "react";
import Link from "next/link";
import Layout from "../../components/Layout/Layout";
import { ProjectLinks } from "../../components/Links";
import Window from "../../components/Window";
import { projects, projectNumber } from "../../data/projects";
import NotFound from "../NotFound";
import styles from "./Projects.module.css";

function Gallery({ project }) {
  const [active, setActive] = useState(null);
  const { shots } = project;
  const change = delta => setActive(i => (i + delta + shots.length) % shots.length);

  function onKeyDown(event) {
    if (event.key === "ArrowLeft") change(-1);
    if (event.key === "ArrowRight") change(1);
  }

  return (
    <div data-slug={project.slug} className={`${styles.gallery} ${project.portrait ? styles.portrait : ""}`}>
      {shots.map(([filename, alt], i) => (
        <button key={filename} onClick={() => setActive(i)} aria-label={`Enlarge: ${alt}`}>
          <img src={asset(`/projects/${filename}`)} alt={alt} />
        </button>
      ))}
      {active !== null && (
        <Window title={shots[active][0]} onClose={() => setActive(null)} onKeyDown={onKeyDown}>
          <img className={styles.large} src={asset(`/projects/${shots[active][0]}`)} alt={shots[active][1]} />
          <div className={styles.controls}>
            <button className="bevel" onClick={() => change(-1)}>← prev</button>
            <span aria-live="polite">{active + 1} / {shots.length}</span>
            <button className="bevel" onClick={() => change(1)}>next →</button>
          </div>
        </Window>
      )}
    </div>
  );
}

export default function Project({ slug }) {

  const index = projects.findIndex(project => project.slug === slug);
  if (index < 0) return <NotFound />;
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index + projects.length - 1) % projects.length];

  return (
    <Layout title={project.title}>
      <div className={styles.meta}>
        <Link prefetch={false} href="/projects">← all projects</Link>
        <span>{projectNumber(index)} · {project.year}</span>
      </div>
      <Gallery project={project} key={slug} />
      <article className="prose">
        <ProjectLinks project={project} />
        <section><h2 className="section-title">About the project:</h2><p>{project.about}</p></section>
        <section><h2 className="section-title">My role:</h2><p>{project.role}</p></section>
        <section><h2 className="section-title">{project.role === "contributor" ? "My contribution:" : "Why I built it:"}</h2><p>{project.story}</p></section>
        <section><h2 className="section-title">Under the hood:</h2><p>{project.technical}</p></section>
        <section><h2 className="section-title">Stack:</h2><p>{project.stack.join(" / ")}</p></section>
      </article>
      <nav className={styles.pager} aria-label="Project navigation">
        <Link prefetch={false} href={`/projects/${previous.slug}`}>← {previous.title}</Link>
        <Link prefetch={false} href={`/projects/${next.slug}`}>{next.title} →</Link>
      </nav>
    </Layout>
  );
}
