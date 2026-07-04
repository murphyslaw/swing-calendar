import type { Config, Email } from "@/types.d.ts";
import { createDefine } from "fresh";

// This specifies the type of "ctx.state" which is used to share
// data among middlewares, layouts and routes.
export interface State {
  shared: string;
}

export const define = createDefine<State>();

export const config: Config = {
  timeZone: "Europe/Berlin",
  locale: "de-DE",
  calendarId: Deno.env.get("CALENDAR_ID") as Email,
  calendarKey: Deno.env.get("CALENDAR_KEY") ?? "",
};
