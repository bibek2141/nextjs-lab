import Link from "next/link";

const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Angular",
  "C#",
  ".NET / ASP.NET Core",
  "Node.js",
  "SQL Server",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
  "GitHub Actions",
];

const experience = [
  {
    role: "Software Engineer II, Full-Stack",
    company: "AF Group",
    period: "2026 — Present",
    points: [
      "Lead the Loss Projection Pricing platform serving 400+ underwriters",
      "Own the full release lifecycle across Dev, Test, Stage, and Prod",
      "Mentor engineers and drive CI/CD improvements",
    ],
  },
  {
    role: "Software Engineer I",
    company: "AF Group",
    period: "2023 — 2026",
    points: [
      "Built full-stack features with Angular, C#/.NET, and SQL Server",
      "Cut data load times 40% through SQL optimization",
    ],
  },
  {
    role: "Junior Software Engineer",
    company: "BC Law",
    period: "2021 — 2022",
    points: [
      "Built an automated notification service processing 50,000+ messages daily",
      "Developed REST APIs and internal tools for legal operations",
    ],
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      {/* Hero */}
      <section className="py-16">
        <p className="text-sm uppercase tracking-widest text-emerald-400">
          Software Engineer II
        </p>
        <h1 className="mt-2 text-5xl font-bold">Bibek Adhikari</h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-400">
          I am a full-stack software engineer with 5 years of experience
          building enterprise web applications with Angular, TypeScript, React,
          Next.js, C#/.NET, and SQL Server.
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            href="/projects"
            className="rounded-full bg-emerald-400 px-5 py-2 font-medium text-zinc-950 hover:bg-emerald-300 transition"
          >
            View projects →
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-zinc-700 px-5 py-2 font-medium hover:border-emerald-400 transition"
          >
            Contact
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="border-t border-zinc-800 py-12">
        <h2 className="text-2xl font-bold">About</h2>
        <div className="mt-4 flex max-w-3xl flex-col gap-4 text-zinc-400">
          <p>
            I&apos;m a full-stack software engineer with 5 years of experience
            building enterprise web applications. At AF Group, I lead a Loss
            Projection Pricing platform used by 400+ underwriters, owning
            everything from Angular frontends and C#/.NET APIs to SQL Server
            optimization and the full release lifecycle.
          </p>
          <p>
            My core stack is TypeScript, Angular, C#, and SQL Server, with React
            and Next.js growing fast — this site is built with them. I&apos;ve
            modernized legacy applications, built high-volume services
            processing 50,000+ messages daily, and cut data load times by 40%
            through query optimization.
          </p>
          <p>
            I care about clean, maintainable code, measurable performance, and
            shipping things real users depend on.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-zinc-800 py-12">
        <h2 className="text-2xl font-bold">Skills</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-zinc-700 px-3 py-1 text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="border-t border-zinc-800 py-12">
        <h2 className="text-2xl font-bold">Experience</h2>
        <div className="mt-6 flex flex-col gap-8">
          {experience.map((job) => (
            <div key={job.role + job.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">
                  {job.role} · {job.company}
                </h3>
                <span className="text-sm text-zinc-500">{job.period}</span>
              </div>
              <ul className="mt-2 list-disc pl-5 text-zinc-400">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 text-zinc-400">
          B.S. Computer Engineering, UC Irvine (2020)
        </p>
      </section>
    </main>
  );
}
