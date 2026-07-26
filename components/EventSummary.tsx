import type { Event } from "@/types.d.ts";
import { IconMap } from "@components/icons/IconMap.tsx";
import { IconPlay } from "@components/icons/IconPlay.tsx";
import { config } from "@utils/config.ts";
import { isBetween } from "@utils/date.ts";

export interface Props {
  event: Event;
}

export function EventSummary({ event }: Props) {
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

  const liveMusicBadge = event.liveMusic
    ? <div class="badge badge-primary badge-xs">Live-Music</div>
    : undefined;

  const lessonsBadge = event.lessons
    ? <div class="badge badge-secondary badge-xs">Unterricht</div>
    : undefined;

  const badges = liveMusicBadge || lessonsBadge
    ? (
      <div class="flex flex-row gap-2">
        {liveMusicBadge}
        {lessonsBadge}
      </div>
    )
    : undefined;

  const displayLocation = event.location
    ? <div class="opacity-60">{event.location}</div>
    : undefined;

  const locationLink = event.location
    ? (
      <a
        href={`https://maps.google.com/?q=${event.location}`}
        class="btn btn-square btn-ghost"
        target="_blank"
      >
        <IconMap />
      </a>
    )
    : undefined;

  const detailsLink = (
    <a
      href={`/events/${event.id}`}
      class="btn btn-square btn-ghost"
    >
      <IconPlay />
    </a>
  );

  const inProgress: boolean = event.status !== "cancelled" && isBetween(
    Temporal.Now.instant().toZonedDateTimeISO(timeZone).toPlainDateTime(),
    startDateTime,
    endDateTime,
    Temporal.PlainDateTime,
    true,
  );

  const eventStatus: Event["status"] = inProgress
    ? "in-progress"
    : event.status;

  return (
    <li
      class="event-summary list-row"
      data-event-status={eventStatus}
    >
      <div
        class={`list-col-grow text-2xl font-thin tabular-nums`}
      >
        <div class="start-time">
          {start} &ndash;
        </div>

        <div class="end-time">{end}</div>
      </div>

      <div class="list-col-grow flex flex-col gap-2">
        <div class="text-lg font-bold title">{event.summary}</div>

        {displayLocation}

        {badges}
      </div>

      {detailsLink}
      {locationLink}
    </li>
  );
}
