import { asset } from "../../asset";
import Link from "next/link";
import { projects } from "../../data/projects";
import styles from "./FeaturedProjects.module.css";

export default function FeaturedProjects() {
  return (
    <section className={styles.section}>
      <h2 className="section-title"><Link prefetch={false} href="/projects">Featured projects:</Link></h2>
      <div className={styles.grid}>
        {projects.slice(0, 2).map(({ slug, title, shots }) => (
          <Link prefetch={false} className={`preview ${styles.item}`} key={slug} href={`/projects/${slug}`}>
            <div className={styles.frame}>
              <img src={asset(`/projects/${shots[0][0]}`)} alt="" />
            </div>
            <span>{title}</span>
          </Link>
        ))}
      </div>
      <Link prefetch={false} className={styles.all} href="/projects">view all projects →</Link>
    </section>
  );
}
