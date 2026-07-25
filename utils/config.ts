import type { Config, Email } from "@/types.d.ts";
import { EventStorage } from "@utils/EventStorage.ts";
import { type IKeyValueStore, KeyValueStore } from "@utils/KeyValueStore.ts";

const keyValueStore: IKeyValueStore = await KeyValueStore.instance(
  Deno.env.get("DENO_KV_DATABASE_ID") ?? "",
);

export const config: Config = {
  timeZone: "Europe/Berlin",
  locale: "de-DE",
  calendarId: Deno.env.get("CALENDAR_ID") as Email,
  calendarKey: Deno.env.get("CALENDAR_KEY") ?? "",
  eventStorage: EventStorage.instance(keyValueStore),
  title: "Swing Dance Events Berlin",
  url: "https://swing-calendar.murphyslaw.deno.net",
};
