import type { Event } from "@/types.d.ts";
import { define } from "@/utils/app.ts";
import { HttpError, page } from "fresh";

interface Data {
  event: Event;
}

export const handler = define.handlers({
  async GET(ctx) {
    const event: Data["event"] = {
      id: ctx.params.id,
      status: "confirmed",
      created: "2011-12-06T13:58:27.000Z",
      updated: "2011-12-06T13:58:27.000Z",
      summary: "Jump For Joy - Cooldown Party!",
      description:
        "The cooldown and goodbye party on sunday will take place in the Haus der Sinne. In this location, we will have two dance floors, with DJ Mosquito Hopkins (Hamburg) playing on the upper floor. On the lower floor, we intend to have a sign-up to play policy, i.e., if you feel like you have the swingingest grooves in your music collection, you can be the DJ for a smaller set. No previous experience needed, just bring your music!\n\nThis party will start a bit earlier than the previous two parties (20:00, might be subject to change) , on account of people leaving sunday night. This party is free for workshop participants, and costs 4€ for non-participants. \n\nWeb: http://www.jumpforjoyberlin.de/html/parties.html\n\n-pt",
      location:
        "Ystader Straße 10, 10437 Berlin, Deutschland (Jump For Joy Party)",
      creator: {
        email: "info@swingbase.de",
      },
      start: "2026-07-05T13:00:00.000Z",
      end: "2026-07-05T15:00:00.000Z",
      eventType: "default",
    };

    if (!event) {
      throw new HttpError(404);
    }

    const data: Data = {
      event,
    };

    return page(data);
  },
});

export default define.page<typeof handler>(({ data }) => {
  return (
    <div>
      <pre>{JSON.stringify(data.event)}</pre>
    </div>
  );
});
