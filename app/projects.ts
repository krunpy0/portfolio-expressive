type Screenshot = { src: string; alt: string };

type Project = {
  slug: string;
  title: string;
  label: string;
  summary: string;
  description: string;
  stack: string[];
  url?: string;
  screenshots: Screenshot[];
};

const moodila: Project = {
  slug: "moodila",
  title: "Moodila",
  label: "mood journal",
  summary: "A private mood tracker and micro-journal for you and your close circle.",
  description: "Moodila is a self-hosted journal for logging how you feel, keeping notes, and seeing patterns over time. Entries are private by default. When you want to share a day, you choose which friends can see it.",
  stack: ["Go (Gin)", "React", "PostgreSQL", "S3-compatible storage"],
  screenshots: [
    { src: "/projects/moodila-home.png", alt: "Moodila dashboard with mood logging and recent entries" },
    { src: "/projects/moodila-calendar.png", alt: "Moodila calendar with a month of mood entries" },
  ],
};

const companySearch: Project = {
  slug: "company-search",
  title: "Company Search",
  label: "company research",
  summary: "Search Russian companies by name or registration number and explore public records with an AI assistant.",
  description: "Company Search brings public company records into a single workspace. Look up an organization by name, INN, or OGRN, then use the chat assistant to ask follow-up questions about the available data and its sources.",
  stack: ["Go (Gin)", "Next.js", "PostgreSQL"],
  screenshots: [
    { src: "/projects/company-landing.png", alt: "Company Search landing page design with company lookup" },
    { src: "/projects/company-chat.png", alt: "Company Search chat interface design" },
  ],
};

export const featuredProjects = [moodila, companySearch];

export const projects: [Project, ...Project[]] = [
  moodila,
  companySearch,
  {
    slug: "min-messenger",
    title: "Min Messenger",
    label: "real-time messaging",
    summary: "A small real-time messenger built while working through The Odin Project.",
    description: "I built Min Messenger to learn how a full-stack chat app fits together. Socket.IO handles live messages, PostgreSQL stores application data through Prisma, and an S3-compatible bucket holds uploads.",
    stack: ["React", "Express", "Socket.IO", "PostgreSQL", "Prisma", "S3"],
    screenshots: [
      { src: "/projects/min-main.png", alt: "Min Messenger main screen with friend search and friends list" },
      { src: "/projects/min-chat.png", alt: "Min Messenger chat view with video attachments and messages" },
    ],
  },
  {
    slug: "paracorpse",
    title: "Paracorpse",
    label: "band website",
    summary: "A website for the band Paracorpse with news, a band profile, and recruitment information.",
    description: "Paracorpse opens with a scroll-driven intro and moves into news and band information. The project also includes a recruitment section and an admin interface for managing site content.",
    stack: ["React", "TypeScript", "Vite"],
    screenshots: [
      { src: "/projects/paracorpse-hero.png", alt: "Paracorpse site hero artwork" },
    ],
  },
];

export type { Project };
