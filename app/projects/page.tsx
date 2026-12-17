import Link from "next/link";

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
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <h1 className="text-4xl font-bold">Projects</h1>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-emerald-400 px-5 py-2 font-medium text-zinc-950 hover:bg-emerald-300 transition"
      >
        Return to home →
      </Link>
      <p className="mt-2 text-zinc-400">
        Pulled live from GitHub, rendered on the server.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            className="rounded-xl border border-zinc-800 p-4 hover:border-emerald-400 transition"
          >
            <h2 className="font-semibold">{repo.name}</h2>
            <p className="mt-1 text-sm text-zinc-400">
              {repo.description ?? "No description"}
            </p>
            {repo.language && (
              <p className="mt-2 text-xs text-emerald-400">{repo.language}</p>
            )}
          </a>
        ))}
      </div>
    </main>
  );
}
