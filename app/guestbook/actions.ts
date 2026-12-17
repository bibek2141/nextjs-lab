"use server";

import { sql } from "@/app/lib/db";
import { revalidatePath } from "next/cache";

export async function signGuestbook(
  prevState: { success: boolean; message: string },
  formData: FormData,
) {
  const name = formData.get("name") as string;
  const message = formData.get("message") as string;

  if (!name || !message) {
    return { success: false, message: "Name and message are required." };
  }

  await sql`INSERT INTO guestbook (name, message) VALUES (${name}, ${message})`;
  revalidatePath("/guestbook");
  return { success: true, message: "Signed. Thanks!" };
}
