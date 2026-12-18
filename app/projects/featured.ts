export type FeaturedProject = {
  name: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    name: "Job Application Tracker",
    description:
      "Full-stack tracker for job applications with status pipeline, salary ranges, and dashboard stats. Demo data; real tracker runs privately.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    liveUrl: "https://bibek-job-tracker.vercel.app",
    githubUrl: "https://github.com/bibek2141/job-tracker",
  },
  {
    name: "Portfolio & Guestbook",
    description:
      "This site. Server components, dynamic routes, server actions, and a Neon Postgres guestbook with live entries.",
    tech: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    liveUrl: "https://nextjs-lab-five.vercel.app",
    githubUrl: "https://github.com/bibek2141/nextjs-lab",
  },
  {
    name: "Movies2Watch",
    description:
      "Movie discovery app with live data, search, and detail views.",
    tech: ["JavaScript", "REST APIs"],
    liveUrl: "https://movies2watch.netlify.app",
    githubUrl: "https://github.com/bibek2141/Movies2Watch",
  },
  {
    name: "Soccer App",
    description:
      "Full-stack soccer application with separate frontend and C# backend.",
    tech: ["C#", "JavaScript"],
    githubUrl: "https://github.com/bibek2141/soccer-app-front-end",
  },
];
