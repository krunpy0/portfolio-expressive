import Link from "next/link";
import Layout from "../components/Layout/Layout";
import { Contacts } from "../components/Links";
import StackSection from "../components/StackSection/StackSection";

export default function About() {
  return (
    <Layout title="About me" repeat={6}>
      <div className="prose">
        <p>hi, i’m krunpy. i’m a full-stack web developer from Miass, Russia.</p>
        <p>I learned how to build real-time chat with <Link prefetch={false} href="/projects/min-messenger">Min Messenger</Link>.
          {" "}These days I work mostly with Go and React. My project <Link prefetch={false} href="/projects/moodila">Moodila</Link> grew
          out of a conversation with a friend about how hard it can be to say you’re having a bad day.</p>
        <p>I also contribute to <Link prefetch={false} href="/projects/f1-notify-bot">F1 Notify Bot</Link>, where I’ve worked on race graphics and reminders.</p>
        <StackSection />
        <section>
          <h2 className="section-title">Contacts:</h2>
          <Contacts full />
        </section>
        <div className="links"><Link prefetch={false} href="/projects">view all projects →</Link></div>
      </div>
    </Layout>
  );
}
