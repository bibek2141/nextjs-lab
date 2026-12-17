"use server";

export async function sendMessage(
  prevState: { success: boolean; message: string },
  formData: FormData,
) {
  const name = formData.get("name") as string;
  const message = formData.get("message") as string;
  const email = formData.get("email") as string;

  if (!name || !message || !email) {
    return { success: false, message: "All fields are required." };
  }

  console.log("New message from:", name, "-", message, "-", email);
  return { success: true, message: `Thanks ${name}, message received.` };
}
