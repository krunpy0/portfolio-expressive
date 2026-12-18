import Layout from "../../components/Layout/Layout";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <Layout title="Projects" repeat={9}>
      {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
    </Layout>
  );
}
