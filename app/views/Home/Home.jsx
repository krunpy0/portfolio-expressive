import Layout from "../../components/Layout/Layout";
import { Contacts } from "../../components/Links";
import StackSection from "../../components/StackSection/StackSection";
import FeaturedProjects from "../../components/FeaturedProjects/FeaturedProjects";
import styles from "./Home.module.css";

export default function Home() {
  const intro = (
    <div className={styles.intro}>
      <p>full-stack web dev.<br />here are a couple of my projects.</p>
      <Contacts />
    </div>
  );
  return (
    <Layout title="krunpy" repeat={10} header={intro}>
      <StackSection />
      <FeaturedProjects />
    </Layout>
  );
}
