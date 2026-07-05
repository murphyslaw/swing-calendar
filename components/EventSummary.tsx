import type { Event } from "@/types.d.ts";
import { IconMap } from "@components/icons/IconMap.tsx";

export interface Props {
  event: Event;
}

export function EventSummary(props: Props) {
  const locale: string = "de-DE";
  const timeZone: string = "Europe/Berlin";

  const startDate: Temporal.PlainDateTime = Temporal.Instant.from(
    props.event.start,
  )
    .toZonedDateTimeISO(timeZone)
    .toPlainDateTime();

  const start: string = startDate.toLocaleString(locale, {
    timeStyle: "short",
  });

  const endDate: Temporal.PlainDateTime = Temporal.Instant.from(props.event.end)
    .toZonedDateTimeISO(timeZone)
    .toPlainDateTime();

  const end: string = endDate.toLocaleString(locale, {
    timeStyle: "short",
  });

  const liveMusicBadge = props.event.liveMusic
    ? <div class="badge badge-primary badge-xs">Live-Music</div>
    : undefined;

  const lessonsBadge = props.event.lessons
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

  const displayLocation = props.event.location
    ? <div class="opacity-60">{props.event.location}</div>
    : undefined;

  const locationLink = props.event.location
    ? (
      <a
        href={`https://maps.google.com/?q=${props.event.location}`}
        class="btn btn-square btn-ghost"
        target="_blank"
      >
        <IconMap />
      </a>
    )
    : undefined;

  return (
    <li class="list-row hover:bg-base-200">
      <div class="list-col-grow">
        <div class="text-2xl font-thin opacity-30 tabular-nums">
          {start} &ndash;
        </div>

        <div class="text-2xl font-thin opacity-30 tabular-nums">{end}</div>
      </div>

      <div class="list-col-grow flex flex-col gap-2">
        <div class="text-lg font-bold">{props.event.summary}</div>

        {displayLocation}

        {badges}
      </div>

      {locationLink}
    </li>
  );
}
