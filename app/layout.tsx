import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/chivo-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "krunpy", template: "%s · krunpy" },
  description: "Full-stack web development and selected projects by krunpy.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
