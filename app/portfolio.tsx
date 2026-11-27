import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "./projects";

export const github = "https://github.com/krunpy0";

export function publicAsset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

const navigation = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/about", label: "about me" },
];

const stack = [
  { label: "backend", tools: ["Go (Gin)", "NodeJS", "ExpressJS"] },
  { label: "frontend", tools: ["TypeScript", "React", "NextJS"] },
  { label: "databases", tools: ["Postgres", "Prisma ORM"] },
];

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  const content = <><span>{children}</span><span aria-hidden="true">↗</span></>;

  return href.startsWith("/")
    ? <Link className="arrow-link" href={href}>{content}</Link>
    : <a className="arrow-link" href={href}>{content}</a>;
}

export function Profile({ page }: { page: "/" | "/projects" | "/about" | "project" }) {
  return (
    <aside className="profile" aria-label="Profile and navigation">
      <Image className="profile-avatar" src={publicAsset("/art/avatar.png")} alt="Illustrated profile avatar" width={237} height={237} />
      <p className="profile-name">krunpy</p>
      <a className="profile-handle" href={github}>@krunpy0</a>
      <p>Miass, RU</p>
      <nav aria-label="Portfolio">
        {navigation.filter(({ href }) => href !== (page === "project" ? "/projects" : page)).map(({ href, label }) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </nav>
      {page === "/projects" ? (
        <p>this is all of my projects. this page will change constantly</p>
      ) : (
        <div className="profile-art" aria-hidden="true">
          <Image src={publicAsset("/art/web-badge.png")} alt="" width={237} height={32} />
          <div className="profile-glyphs">
            <Image src={publicAsset("/art/glyph-orbit.png")} alt="" width={71} height={55} />
            <Image src={publicAsset("/art/glyph-eye.png")} alt="" width={84} height={61} />
            <Image src={publicAsset("/art/glyph-star.png")} alt="" width={62} height={55} />
          </div>
        </div>
      )}
    </aside>
  );
}

export function Stack() {
  return (
    <section aria-labelledby="stack">
      <h2 className="section-title" id="stack">Stack:</h2>
      <dl className="stack-grid">
        {stack.map(({ label, tools }) => (
          <div key={label}>
            <dt>{label} <span aria-hidden="true">&gt;</span></dt>
            <dd>{tools.map((tool) => <span key={tool}>{tool}</span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ProjectPreview({ project, secondary = false }: { project: Project; secondary?: boolean }) {
  const screenshot = project.screenshots[Number(secondary)];

  return (
    <div className="project-preview" data-project={project.slug}>
      {screenshot ? (
        <Image src={publicAsset(screenshot.src)} alt={screenshot.alt} fill />
      ) : (
        <div className="project-art">
          <span>{secondary ? "Stack" : project.label}</span>
          <strong>{secondary ? project.stack.join(" / ") : project.title}</strong>
        </div>
      )}
    </div>
  );
}

export function InnerPage({ title, page, children }: { title: string; page: "project" | "/about"; children: ReactNode }) {
  return (
    <main className="inner-page">
      <h1 className="inner-title">{title}</h1>
      <div className="inner-grid">
        <div className="inner-content">{children}</div>
        <Profile page={page} />
      </div>
    </main>
  );
}
