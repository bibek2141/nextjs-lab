import Link from "next/link";
import ProjectList from "./ProjectList";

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
    { next: { revalidate: 3600 } }
  );
  const repos: Repo[] = await res.json();

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <Link href="/" className="text-sm text-emerald-400 hover:underline">
        ← Return to home
      </Link>
      <h1 className="mt-4 text-4xl font-bold">Projects</h1>
      <p className="mt-2 text-zinc-400">
        Pulled live from GitHub, rendered on the server.
      </p>
      <ProjectList repos={repos} />
    </main>
  );
}