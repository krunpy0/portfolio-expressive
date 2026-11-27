import Image from "next/image";
import Link from "next/link";
import { ArrowLink, github, Profile, ProjectPreview, publicAsset, Stack } from "./portfolio";
import { featuredProjects } from "./projects";

export default function Home() {
  return (
    <main className="home">
      <div className="home-collage" aria-hidden="true">
        <Image src={publicAsset("/art/side-collage.png")} alt="" width={284} height={982} priority />
      </div>
      <div className="home-content">
        <header className="home-header">
          <h1 className="masthead" aria-label="krunpy">krunp<strong aria-hidden="true">yyyyyyyyyy</strong></h1>
          <div className="home-intro">
            <p>full-stack web dev. i have some pretty cool projects.<br className="desktop-break" /> check them out. please</p>
            <nav className="home-links" aria-label="Social links">
              <ArrowLink href={github}>github</ArrowLink>
            </nav>
          </div>
        </header>
        <div className="home-grid">
          <Profile page="/" />
          <div>
            <Stack />
            <section className="featured" aria-labelledby="featured-title">
              <h2 id="featured-title" className="section-title"><Link href="/projects">Featured projects:</Link></h2>
              <div className="featured-grid">
                {featuredProjects.map((project) => (
                  <Link key={project.slug} className="featured-project" href={`/projects/${project.slug}`} aria-label={project.title}>
                    <div className="featured-window">
                      <ProjectPreview project={project} />
                    </div>
                    <span>{project.title}</span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
