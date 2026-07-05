import type { Email } from "@/types.d.ts";

export interface Config {
  timeZone: string;
  locale: string;
  calendarId: Email;
  calendarKey: string;
  denoKvDatabaseId: string;
  title: string;
  url: string;
}

export const config: Config = {
  timeZone: "Europe/Berlin",
  locale: "de-DE",
  calendarId: Deno.env.get("CALENDAR_ID") as Email,
  calendarKey: Deno.env.get("CALENDAR_KEY") ?? "",
  denoKvDatabaseId: Deno.env.get("DENO_KV_DATABASE_ID") ?? "",
  title: "Swing Dance Events Berlin",
  url: "https://swing-calendar.murphyslaw.deno.net",
};
