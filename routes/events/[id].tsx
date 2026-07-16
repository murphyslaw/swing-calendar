import type { Event } from "@/types.d.ts";
import { define } from "@/utils/app.ts";
import { IconClock } from "@components/icons/IconClock.tsx";
import { IconContact } from "@components/icons/IconContact.tsx";
import { IconMap } from "@components/icons/IconMap.tsx";
import { config } from "@utils/config.ts";
import { isBetween } from "@utils/date.ts";
import { EventStorage } from "@utils/db.ts";
import { HttpError, page } from "fresh";
import type { JSX } from "preact";

interface Data {
  event: Event;
}

export const handler = define.handlers({
  async GET(ctx) {
    const event: Data["event"] | null = await new EventStorage().get(
      ctx.params.id,
    );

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
  const event: Data["event"] = data.event;
  const locale: string = config.locale;
  const timeZone: string = config.timeZone;

  const startDateTime: Temporal.PlainDateTime = Temporal.Instant.from(
    event.start,
  )
    .toZonedDateTimeISO(timeZone)
    .toPlainDateTime();

  const start: string = startDateTime.toLocaleString(locale, {
    timeStyle: "short",
  });

  const endDateTime: Temporal.PlainDateTime = Temporal.Instant.from(event.end)
    .toZonedDateTimeISO(timeZone)
    .toPlainDateTime();

  const end: string = endDateTime.toLocaleString(locale, {
    timeStyle: "short",
  });

  const plainDate: Temporal.PlainDate = Temporal.PlainDate.from(startDateTime);

  const updated: string = Temporal.Instant.from(
    event.updated,
  )
    .toZonedDateTimeISO(timeZone)
    .toPlainDateTime()
    .toLocaleString(locale, { dateStyle: "full", timeStyle: "short" });

  const locationLink: JSX.Element | undefined = event.location
    ? (
      <li>
        <IconMap class="size-4 me-2 inline-block" />

        <a
          href={`https://maps.google.com/?q=${event.location}`}
          class="link link-primary"
          target="_blank"
        >
          {event.location}
        </a>
      </li>
    )
    : undefined;

  const active: boolean = isBetween(
    Temporal.Now.instant().toZonedDateTimeISO(timeZone).toPlainDateTime(),
    startDateTime,
    endDateTime,
    Temporal.PlainDateTime,
    true,
  );

  const timeClasses: string = active ? "text-success" : "";

  const description: JSX.Element = (
    // deno-lint-ignore react-no-danger
    <p dangerouslySetInnerHTML={{ __html: event.description }} />
  );

  return (
    <>
      <h2 class="flex gap-2">
        {event.summary}
      </h2>

      <ul class="my-6 flex flex-col gap-2 text-xs">
        <li class={timeClasses}>
          <IconClock class="size-4 me-2 inline-block" />

          <span>
            {plainDate.toLocaleString(config.locale, {
              dateStyle: "full",
            })}, {start} &mdash; {end}
          </span>
        </li>

        {locationLink}

        <li>
          <IconContact class="size-4 me-2 inline-block" />

          <a
            href={`mailto:${event.creator.email}`}
            class="link link-primary"
            target="_blank"
          >
            {event.creator.email}
          </a>
        </li>
      </ul>

      {{ description }}

      <div class="divider"></div>

      <p class="mt-4 text-center text-xs text-neutral">
        Zuletzt aktualisiert<br />
        {updated} Uhr
      </p>
    </>
  );
});
