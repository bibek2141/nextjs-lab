import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-8">
      <div className="max-w-xl">
        <p className="text-sm uppercase tracking-widest text-emerald-400">
          Software Engineer II
        </p>
        <h1 className="mt-2 text-5xl font-bold">Bibek Adhikari</h1>
        <p className="mt-4 text-zinc-400">
          Full-stack engineer building enterprise platforms for 400+ users.
          Currently leveling up in React and Next.js.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "TypeScript",
            "React",
            "Next.js",
            "C#",
            ".NET",
            "Angular",
            "SQL Server",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-zinc-700 px-3 py-1 text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="mt-8 inline-block rounded-full bg-emerald-400 px-5 py-2 font-medium text-zinc-950 hover:bg-emerald-300 transition"
          >
            View projects →
          </Link>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-emerald-400 px-5 py-2 font-medium text-zinc-950 hover:bg-emerald-300 transition"
          >
            Contact Me →
          </Link>
        </div>
      </div>
    </main>
  );
}
