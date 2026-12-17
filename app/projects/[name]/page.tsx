import Link from "next/link";
import { Suspense } from "react";

export async function generateStaticParams() {
  const res = await fetch(
    "https://api.github.com/users/bibek2141/repos?sort=updated",
    { next: { revalidate: 3600 } },
  );
  const repos = await res.json();
  return repos.map((repo: { name: string }) => ({ name: repo.name }));
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  const res = await fetch(`https://api.github.com/repos/bibek2141/${name}`, {
    next: { revalidate: 3600 },
  });
  const repo = await res.json();

  return (
    <>
      <h1 className="mt-4 text-4xl font-bold">{repo.name}</h1>
      <p className="mt-2 text-zinc-400">
        {repo.description ?? "No description"}
      </p>
      <div className="mt-6 flex gap-6 text-sm">
        <span>★ {repo.stargazers_count} stars</span>
        <span>⑂ {repo.forks_count} forks</span>
        <span>{repo.language ?? "—"}</span>
      </div>
      <a
        href={repo.html_url}
        target="_blank"
        className="mt-8 inline-block rounded-full bg-emerald-400 px-5 py-2 font-medium text-zinc-950 hover:bg-emerald-300 transition"
      >
        View on GitHub →
      </a>
    </>
  );
}

export default function ProjectDetail({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <Link
        href="/projects"
        className="text-sm text-emerald-400 hover:underline"
      >
        ← All projects
      </Link>
      <Suspense
        fallback={<p className="mt-4 text-zinc-400">Loading project…</p>}
      >
        <ProjectDetailContent params={params} />
      </Suspense>
    </main>
  );
}
