import Link from "next/link";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <h1 className="text-4xl font-bold">Contact Me</h1>
      <ContactForm />
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-emerald-400 px-5 py-2 font-medium text-zinc-950 hover:bg-emerald-300 transition"
      >
        ← Back to Home
      </Link>
    </main>
  );
}
