import Link from "next/link";
import ProjectList from "./ProjectList";
import { featuredProjects } from "./featured";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
};

export default async function Projects() {
  const res = await fetch(
    "https://api.github.com/users/bibek2141/repos?sort=updated",
    { next: { revalidate: 3600 } },
  );
  const repos: Repo[] = await res.json();

  return (
    <main className="mx-auto min-h-screen max-w-5xl p-8">
      <Link href="/" className="text-sm text-emerald-400 hover:underline">
        ← Return to home
      </Link>
      <h1 className="mt-4 text-4xl font-bold">Projects</h1>
      <p className="mt-2 text-zinc-400">
        Selected work, plus everything on GitHub below.
      </p>

      <h2 className="mt-10 text-2xl font-bold">Featured</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {featuredProjects.map((project) => (
          <div
            key={project.name}
            className="rounded-xl border border-zinc-800 p-4"
          >
            <h3 className="font-semibold">{project.name}</h3>
            <p className="mt-1 text-sm text-zinc-400">{project.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-zinc-700 px-2 py-0.5 text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-3 flex gap-4 text-sm">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  className="text-emerald-400 hover:underline"
                >
                  Live →
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                className="text-emerald-400 hover:underline"
              >
                GitHub →
              </a>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-bold">All repositories</h2>
      <ProjectList repos={repos} />
    </main>
  );
}
