import { asset } from "../../asset";
import Link from "next/link";
import { projectNumber } from "../../data/projects";
import { ProjectLinks } from "../Links";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project, index }) {
  const path = `/projects/${project.slug}`;
  const [filename, alt] = project.shots[0];

  return (
    <article className={styles.card}>
      <Link prefetch={false} href={path} className={`preview ${styles.thumb}`} aria-label={`Explore ${project.title}`}>
        <img src={asset(`/projects/${filename}`)} alt={alt} loading={index > 1 ? "lazy" : "eager"} />
      </Link>
      <div className={styles.info}>
        <div className={styles.meta}><span>{projectNumber(index)}</span> {project.year} · {project.role}</div>
        <h2><Link prefetch={false} href={path}>{project.title}</Link></h2>
        <p>{project.summary}</p>
        <p className={styles.tools}>{project.stack.join(" / ")}</p>
        <ProjectLinks project={project} details />
      </div>
    </article>
  );
}
