import { Suspense } from "react";
import {sql} from "@/app/lib/db";
import GuestbookForm from "./GuestbookForm";

async function Messages() {
  const messages = await sql`
    SELECT id, name, message, created_at
    FROM guestbook
    ORDER BY created_at DESC
  `;

  return (
    <div className="mt-8 flex max-w-md flex-col gap-4">
      {messages.map((entry) => (
        <div key={entry.id} className="rounded-xl border border-zinc-800 p-4">
          <p>{entry.message}</p>
          <p className="mt-1 text-sm text-zinc-500">
            — {entry.name}, {new Date(entry.created_at).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function Guestbook() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <h1 className="text-4xl font-bold">Guestbook</h1>
      <GuestbookForm />
      <Suspense
        fallback={<p className="mt-8 text-zinc-400">Loading entries…</p>}
      >
        <Messages />
      </Suspense>
    </main>
  );
}
