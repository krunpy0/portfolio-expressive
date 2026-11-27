import { ArrowLink } from "./portfolio";

export default function NotFound() {
  return (
    <main className="inner-page">
      <h1 className="inner-title">Page not found</h1>
      <nav className="page-links" aria-label="Portfolio">
        <ArrowLink href="/">Home</ArrowLink>
        <ArrowLink href="/projects">Projects</ArrowLink>
      </nav>
    </main>
  );
}
