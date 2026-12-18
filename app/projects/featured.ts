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
    name: "AI Codebase Explainer",
    description:
      "Paste any GitHub repo and get a streamed architecture explanation. Fetches the file tree and key files via GitHub's API, grounds an LLM prompt in them, streams the analysis with rate limiting.",
    tech: ["Next.js", "TypeScript", "Vercel AI SDK", "Gemini"],
    liveUrl: "https://bibek-ai-codebase-explainer-bay.vercel.app",
    githubUrl: "https://github.com/bibek2141/ai-codebase-explainer",
  },
  {
    name: "FPL Live",
    description:
      "Live Fantasy Premier League dashboard: searchable players, fixtures, auto-refreshing live points, your own team and league standings. Server routes merge the official FPL API; client polls every 60s during matches.",
    tech: ["Next.js", "TypeScript", "REST APIs", "Polling"],
    liveUrl: "https://fpl-live-xi.vercel.app",
    githubUrl: "https://github.com/bibek2141/fpl-live",
  },
  {
    name: "Orders Dashboard",
    description:
      "E-commerce analytics dashboard: KPI cards, 30-day revenue chart, and a searchable, filterable, sortable orders table with pagination. Server-computed metrics, client-side table state.",
    tech: ["Next.js", "TypeScript", "Recharts", "Tailwind"],
    liveUrl: "https://bibek-orders-dashboard.vercel.app",
    githubUrl: "https://github.com/bibek2141/orders-dashboard",
  },
  {
  name: "Tasks API (Azure)",
  description:
    "ASP.NET Core REST API with EF Core and Neon Postgres, deployed to Azure App Service. GitHub Actions CI/CD on every push, connection string in Azure app settings, CORS enabled for frontend clients.",
  tech: ["C#", ".NET 10", "EF Core", "Azure", "GitHub Actions"],
  liveUrl: "https://bibek-tasks-api-gvb4gag7bgeudwfm.westus3-01.azurewebsites.net/api/tasks",
  githubUrl: "https://github.com/bibek2141/tasks-api",
  },
  {
    name: "Portfolio",
    description:
      "This site. Next.js App Router with server components, dynamic project routes pulling live GitHub data, and a server-actions contact form. Deployed on Vercel.",
    tech: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    liveUrl: "https://bibeka-portfolio.vercel.app/",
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
