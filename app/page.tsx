import Image from "next/image";
import Link from "next/link";
import { ArrowLink, discord, email, github, Profile, ProjectPreview, publicAsset, Stack, telegram } from "./portfolio";
import { featuredProjects } from "./projects";

export default function Home() {
  return (
    <main className="home">
      <div className="home-collage" aria-hidden="true">
        <Image src={publicAsset("/art/side-collage.png")} alt="" fill sizes="(max-width: 760px) 0px, 284px" priority />
      </div>
      <div className="home-content">
        <header className="home-header">
          <h1 className="masthead" aria-label="krunpy">krunp<strong aria-hidden="true">yyyyyyyyyy</strong></h1>
          <div className="home-intro">
            <p>full-stack web dev.<br className="desktop-break" /> here are a couple of my projects.</p>
            <nav className="home-links" aria-label="Contact links">
              <ArrowLink href={github}>github</ArrowLink>
              <ArrowLink href={telegram}>telegram</ArrowLink>
              <ArrowLink href={`mailto:${email}`}>email</ArrowLink>
              <span className="contact-handle">discord: {discord}</span>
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
