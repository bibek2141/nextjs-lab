"use client";
import Link from "next/link";

import { useState } from "react";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
};

export default function ProjectList({ repos }: { repos: Repo[] }) {
  const [query, setQuery] = useState("");

  const filtered = repos.filter((repo) =>
    repo.name.toLowerCase().includes(query.toLowerCase()) || repo.description?.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search projects..."
        className="mt-6 w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 outline-none focus:border-emerald-400"
      />
      <p className="mt-2 text-sm text-zinc-500">
        {filtered.length} of {repos.length} projects
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {filtered.map((repo) => (
          <Link
            key={repo.id}
            href={`/projects/${repo.name}`}
            className="rounded-xl border border-zinc-800 p-4 hover:border-emerald-400 transition"
          >
            <h2 className="font-semibold">{repo.name}</h2>
            <p className="mt-1 text-sm text-zinc-400">
              {repo.description ?? "No description"}
            </p>
            {repo.language && (
              <p className="mt-2 text-xs text-emerald-400">{repo.language}</p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
