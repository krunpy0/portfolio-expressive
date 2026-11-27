import type { Metadata } from "next";
import Link from "next/link";
import { github, Profile, ProjectPreview } from "../portfolio";
import { projects } from "../projects";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <main className="projects-page">
      <h1 className="masthead projects-title" aria-label="Projects">Project<strong aria-hidden="true">sssssssss</strong></h1>
      <div className="projects-grid">
        <div>
          {projects.map((project) => (
            <article className="project-row" key={project.slug}>
              <ProjectPreview project={project} />
              <div>
                <h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2>
                <p>{project.summary}</p>
                <div className="row-links">
                  <Link href={`/projects/${project.slug}`} aria-label={`Read more about ${project.title}`}>Read more</Link>
                  <a href={`${github}/${project.slug}`} aria-label={`${project.title} on GitHub`}>GitHub</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <Profile page="/projects" />
      </div>
    </main>
  );
}
