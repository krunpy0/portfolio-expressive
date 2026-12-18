import type { Metadata } from "next";
import Projects from "../views/Projects/Projects";

export const metadata: Metadata = { title: "Projects" };

export default function Page() {
  return <Projects />;
}
