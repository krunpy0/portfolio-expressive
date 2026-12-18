import type { Metadata } from "next";
import About from "../views/About";

export const metadata: Metadata = { title: "About me" };

export default function Page() {
  return <About />;
}
