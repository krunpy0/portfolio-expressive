import type { Metadata } from "next";
import { ArrowLink, discord, email, github, InnerPage, Stack, telegram } from "../portfolio";

export const metadata: Metadata = { title: "About me" };

export default function About() {
  return (
    <InnerPage title="About me" page="/about">
      <div className="about-copy">
        <p>hi, i’m krunpy. i’m a full-stack web developer.</p>
        <p>I built Moodila, a private mood journal, and made Min Messenger while working through The Odin Project. I’ve also built a tool for looking up Russian companies and a website for the band Paracorpse.</p>
        <Stack />
        <section aria-labelledby="contacts">
          <h2 className="section-title" id="contacts">Contacts:</h2>
          <ul className="contacts-list">
            <li><ArrowLink href={telegram}>tg @krunpy</ArrowLink></li>
            <li><span>discord {discord}</span></li>
            <li><ArrowLink href={`mailto:${email}`}>{email}</ArrowLink></li>
            <li><ArrowLink href={github}>github @krunpy0</ArrowLink></li>
          </ul>
        </section>
      </div>
      <nav className="page-links" aria-label="More about krunpy">
        <ArrowLink href="/projects">Projects</ArrowLink>
        <ArrowLink href={github}>GitHub</ArrowLink>
      </nav>
    </InnerPage>
  );
}
