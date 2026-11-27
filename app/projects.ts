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
  summary: "A private mood journal with the option to share entries with friends.",
  description: "Moodila is a self-hosted journal where you can record how you feel and leave a note. Over time, you can look back for patterns in your moods. Entries are private by default, and you can choose which friends can see a day you share.",
  stack: ["Go (Gin)", "React", "PostgreSQL", "S3-compatible storage"],
  url: "https://moodila.krunpy.ru",
  screenshots: [
    { src: "/projects/moodila-home.png", alt: "Moodila dashboard with mood logging and recent entries" },
    { src: "/projects/moodila-calendar.png", alt: "Moodila calendar with a month of mood entries" },
  ],
};

const companySearch: Project = {
  slug: "company-search",
  title: "Company Search",
  label: "company research",
  summary: "Look up Russian companies by name, INN, or OGRN and ask an AI assistant about their public records.",
  description: "Search by company name, tax ID (INN), or registration number (OGRN) to see a company’s public records in one place. You can ask follow-up questions in the chat, including where the data came from.",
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
    summary: "A small real-time chat app I built while working through The Odin Project.",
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
    summary: "The Paracorpse website has band news, a profile, and information on how to join.",
    description: "The intro animates as you scroll. Further down, you can read the news, learn about the band, or find out how to join. An admin panel lets you update the site’s content.",
    stack: ["React", "TypeScript", "Vite"],
    url: "https://krunpy0.github.io/paracorpse/",
    screenshots: [
      { src: "/projects/paracorpse-hero.png", alt: "Paracorpse site hero artwork" },
    ],
  },
];

export type { Project };
