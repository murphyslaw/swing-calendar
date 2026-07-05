import type { Email } from "@/types.d.ts";

export function isValidEmail(maybeEmail: string): maybeEmail is Email {
  return maybeEmail.includes("@");
}
