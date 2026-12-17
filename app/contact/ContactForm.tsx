"use client";

import { useActionState } from "react";
import { sendMessage } from "./actions";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, {
    success: false,
    message: "",
  });

  return (
    <form action={formAction} className="mt-8 flex max-w-md flex-col gap-4">
      <input
        name="name"
        placeholder="Your name"
        required
        className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 outline-none focus:border-emerald-400"
      />
      <input
        name="email"
        type="email"
        placeholder="Your email"
        required
        className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 outline-none focus:border-emerald-400"
      />
      <textarea
        name="message"
        placeholder="Your message"
        required
        rows={4}
        className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 outline-none focus:border-emerald-400"
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-emerald-400 px-5 py-2 font-medium text-zinc-950 hover:bg-emerald-300 transition disabled:opacity-50"
      >
        {pending ? "Sending..." : "Send"}
      </button>
      {state.message && (
        <p className={state.success ? "text-emerald-400" : "text-red-400"}>
          {state.message}
        </p>
      )}
    </form>
  );
}
