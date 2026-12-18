import Link from "next/link";
import Layout from "../components/Layout/Layout";

export default function NotFound() {
  return (
    <Layout title="404" repeat={6}>
      <div className="window-inner error">
        <div className="title-bar">Error 404<Link prefetch={false} href="/" className="bevel" aria-label="Close and return home">×</Link></div>
        <div className="message">
          <p>Page not found.</p>
          <Link prefetch={false} className="bevel" href="/">← home</Link>{" "}
          <Link prefetch={false} className="bevel" href="/projects">projects →</Link>
        </div>
      </div>
    </Layout>
  );
}
