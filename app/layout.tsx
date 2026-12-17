import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bibek Adhikari — Software Engineer",
  description:
    "Full-stack software engineer building enterprise platforms. TypeScript, React, Next.js, C#, .NET, Angular.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-100 antialiased">
        <header className="border-b border-zinc-800">
          <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
            <Link href="/" className="font-bold">
              Bibek Adhikari
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/projects" className="hover:text-emerald-400">
                Projects
              </Link>
              <Link href="/guestbook" className="hover:text-emerald-400">
                Guestbook
              </Link>
              <Link href="/contact" className="hover:text-emerald-400">
                Contact
              </Link>
            </div>
          </nav>
        </header>
        {children}
        <footer className="border-t border-zinc-800 p-4 text-center text-sm text-zinc-500">
          Built with Next.js, TypeScript, and Tailwind. Deployed on Vercel.
        </footer>
      </body>
    </html>
  );
}
