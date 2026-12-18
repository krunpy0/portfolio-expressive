import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Project from "../../views/Projects/Project";
import { projects } from "../../data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return { title: project.title, description: project.summary };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!projects.some((project) => project.slug === slug)) notFound();

  return <Project slug={slug} />;
}
