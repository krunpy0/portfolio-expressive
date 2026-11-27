import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLink, github, InnerPage } from "../../portfolio";
import { projects } from "../../projects";
import { DetailMedia } from "./detail-media";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) notFound();

  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((entry) => entry.slug === slug);
  const project = projects[index];

  if (!project) notFound();

  const nextProject = projects[index + 1] ?? projects[0];

  return (
    <InnerPage title={project.title} page="project">
      <DetailMedia project={project} />
      <div className="detail-description">
        <p>{project.description}</p>
        <ul aria-label="Project stack">
          {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <div className="detail-links">
          {project.url && <ArrowLink href={project.url}>Visit</ArrowLink>}
          <ArrowLink href={`${github}/${project.slug}`}>GitHub</ArrowLink>
        </div>
      </div>
      <nav className="page-links" aria-label="Project navigation">
        <ArrowLink href="/">Home</ArrowLink>
        <ArrowLink href={`/projects/${nextProject.slug}`}>Next</ArrowLink>
      </nav>
    </InnerPage>
  );
}
