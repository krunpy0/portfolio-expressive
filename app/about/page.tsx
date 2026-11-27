import type { Metadata } from "next";
import { ArrowLink, github, InnerPage, Stack } from "../portfolio";

export const metadata: Metadata = { title: "About me" };

export default function About() {
  return (
    <InnerPage title="About me" page="/about">
      <div className="about-copy">
        <p>hi, i’m krunpy. i’m a full-stack web developer.</p>
        <p>I built Moodila, a private mood journal, and made Min Messenger while working through The Odin Project. I’ve also built a tool for looking up Russian companies and a website for the band Paracorpse.</p>
        <Stack />
      </div>
      <nav className="page-links" aria-label="More about krunpy">
        <ArrowLink href="/projects">Projects</ArrowLink>
        <ArrowLink href={github}>GitHub</ArrowLink>
      </nav>
    </InnerPage>
  );
}
