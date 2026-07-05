import type { Event } from "@/types.d.ts";
import { define } from "@/utils/app.ts";
import { EventStorage } from "@/utils/db.ts";
import { EventSummary } from "@components/EventSummary.tsx";
import { config } from "@utils/config.ts";
import { page } from "fresh";
import type { JSX } from "preact";

interface Data {
  events: Event[];
}

export const handler = define.handlers({
  async GET() {
    const events: Data["events"] = await new EventStorage().list();

    const data: Data = {
      events,
    };

    return page(data);
  },
});

interface GroupedByDate {
  [key: string]: Event[];
}

export default define.page<typeof handler>(({ data }) => {
  const eventsGroupedByDate: GroupedByDate = data.events.reduce(
    (acc: GroupedByDate, event: Event) => {
      const date: string = Temporal.Instant.from(event.start)
        .toZonedDateTimeISO(config.timeZone)
        .toPlainDate()
        .toString();

      // filter past events
      if (
        date <
          Temporal.Now.instant()
            .toZonedDateTimeISO(config.timeZone)
            .startOfDay()
            .toPlainDate()
            .toString()
      ) {
        return acc;
      }

      if (!acc[date]) {
        acc[date] = [];
      }

      acc[date].push(event);

      return acc;
    },
    {},
  );

  const groups: JSX.Element[] = Object.keys(eventsGroupedByDate).map(
    (date: string) => {
      const plainDate: Temporal.PlainDate = Temporal.PlainDate.from(date);

      const displayDateClasses: string | undefined =
        Temporal.Now.plainDateISO().equals(plainDate)
          ? "border-l-4 border-success pl-2"
          : undefined;
      const displayDate: JSX.Element = (
        <div class={displayDateClasses}>
          {plainDate.toLocaleString(config.locale, {
            dateStyle: "full",
          })}
        </div>
      );

      const events: JSX.Element[] = eventsGroupedByDate[date].map((event) => (
        <EventSummary key={event.id} event={event} />
      ));

      return (
        <ul class="list bg-base-100 rounded-box shadow-md">
          <li class="p-4 pb-2 text-xs opacity-60 tracking-wide">
            {displayDate}
          </li>

          {events}
        </ul>
      );
    },
  );

  return <div class="flex flex-col gap-5">{groups}</div>;
});
