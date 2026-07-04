import { Event } from "@/types.d.ts";
import { define } from "@/utils.ts";
import { EventSummary } from "@components/EventSummary.tsx";
import { HttpError, page } from "fresh";
import { randomUUID } from "node:crypto";

interface Data {
  events: Event[];
}

export const handler = define.handlers({
  async GET() {
    const events: Data["events"] = [
      {
        id: randomUUID(),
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
        start: "2026-07-04T13:00:00.000Z",
        end: "2026-07-04T15:00:00.000Z",
        eventType: "default",
        liveMusic: true,
        lessons: true,
      },
      {
        id: randomUUID(),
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
        start: "2026-07-04T17:00:00.000Z",
        end: "2026-07-04T21:00:00.000Z",
        eventType: "default",
        liveMusic: true,
        lessons: false,
      },
      {
        id: randomUUID(),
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
        start: "2026-07-06T17:00:00.000Z",
        end: "2026-07-06T21:00:00.000Z",
        eventType: "default",
        liveMusic: false,
        lessons: false,
      },
    ];

    if (!events) {
      throw new HttpError(404);
    }

    const data: Data = {
      events,
    };

    return page(data);
  },
});

interface GroupedByDate {
  [key: string]: Event[];
}

export default define.page<typeof handler>(({ data, state }) => {
  console.log("Shared value ", state.shared, data);

  const eventsGroupedByDate = data.events.reduce(
    (acc: GroupedByDate, event) => {
      const date: string = Temporal.Instant.from(event.start)
        .toZonedDateTimeISO("Europe/Berlin")
        .toPlainDate()
        .toString();

      if (!acc[date]) {
        acc[date] = [];
      }

      acc[date].push(event);

      return acc;
    },
    {},
  );

  const groups = Object.keys(eventsGroupedByDate).map((date) => {
    const plainDate = Temporal.PlainDate.from(date);

    const displayDateClasses = Temporal.Now.plainDateISO().equals(plainDate)
      ? "border-l-4 border-success pl-2"
      : undefined;
    const displayDate = (
      <div class={displayDateClasses}>
        {plainDate.toLocaleString("de-DE", {
          dateStyle: "full",
        })}
      </div>
    );

    const events = eventsGroupedByDate[date].map((event) => (
      <EventSummary key={event.id} event={event} />
    ));

    return (
      <ul class="list bg-base-100 rounded-box shadow-md">
        <li class="p-4 pb-2 text-xs opacity-60 tracking-wide">{displayDate}</li>

        {events}
      </ul>
    );
  });

  return <div class="flex flex-col gap-5">{groups}</div>;
});
