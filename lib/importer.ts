import type { Email, Event } from "@/types.d.ts";
import { type Config } from "@/utils/config.ts";
import { EventStorage } from "@utils/db.ts";
import { isValidEmail } from "@utils/email.ts";

interface GoogleCalendarEvent {
  id: string;
  status: string;
  created: string;
  updated: string;
  summary: string;
  description: string;
  location?: string;
  creator: {
    email: string;
  };
  start: {
    dateTime: string;
    timeZone: string;
  };
  end: {
    dateTime: string;
    timeZone: string;
  };
}

export class Importer {
  constructor(private config: Config) {}

  private getEventsUrl(): URL {
    const timeMin: Temporal.ZonedDateTime = Temporal.Now.zonedDateTimeISO(
      this.config.timeZone,
    ).startOfDay()
      .round(
        "seconds",
      );
    const timeMax: Temporal.ZonedDateTime = timeMin.add({ days: 7 + 1 });

    const calendarId: Email = this.config.calendarId;

    const url: URL = new URL(
      `/calendar/v3/calendars/${calendarId}/events`,
      "https://clients6.google.com",
    );

    url.searchParams.set("calendarId", calendarId);
    url.searchParams.set("singleEvents", "true");
    url.searchParams.set("eventTypes", "default");
    url.searchParams.set("timeZone", this.config.timeZone);
    url.searchParams.set("maxResults", "250");
    url.searchParams.set("sanitizeHtml", "true");
    url.searchParams.set(
      "timeMin",
      timeMin.toString({ timeZoneName: "never" }),
    );
    url.searchParams.set(
      "timeMax",
      timeMax.toString({ timeZoneName: "never" }),
    );
    url.searchParams.set("key", this.config.calendarKey);

    return url;
  }

  private async fetchEvents(
    eventsUrl: URL,
  ): Promise<GoogleCalendarEvent[]> {
    console.log(`Fetching events from API: ${eventsUrl}...`);
    const response = await fetch(eventsUrl, {
      headers: {
        "Accept": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(
        `HTTP Error! Status: ${response.status} ${response.statusText}`,
      );
    }

    const { items: events }: { items: GoogleCalendarEvent[] } = await response
      .json();

    if (!events || !Array.isArray(events)) {
      throw new Error("Invalid JSON structure: 'items' array not found.");
    }

    console.log(`Found ${events.length} events. Importing...`);

    return events;
  }

  private normalizeEvent(item: GoogleCalendarEvent): Event | undefined {
    if (item.status && item.status !== "confirmed") {
      console.warn(
        `⚠️ Skipping event ID ${item.id ?? "unknown"}: Unconfirmed status.`,
      );

      return;
    }

    const startDate = item.start?.dateTime;
    if (!startDate) {
      console.warn(
        `⚠️ Skipping event ID ${item.id ?? "unknown"}: Missing start date.`,
      );

      return;
    }

    const endDate = item.end?.dateTime;
    if (!endDate) {
      console.warn(
        `⚠️ Skipping event ID ${item.id ?? "unknown"}: Missing end date.`,
      );

      return;
    }

    if (!item.summary) {
      console.warn(
        `⚠️ Skipping event ID ${item.id ?? "unknown"}: Missing summary.`,
      );

      return;
    }

    if (!item.creator.email || !isValidEmail(item.creator.email)) {
      console.warn(
        `⚠️ Skipping event ID ${item.id ?? "unknown"}: Missing creator.email.`,
      );

      return;
    }

    const normalizedEvent: Event = {
      id: item.id,
      summary: item.summary.trim(),
      // Clean HTML tags from Google Calendar description if necessary, or store as-is
      description: item.description?.trim() ?? "",
      start: Temporal.Instant.from(startDate).toZonedDateTimeISO(
        item.start.timeZone,
      ).toInstant().toString(),
      end: Temporal.Instant.from(endDate).toZonedDateTimeISO(item.end.timeZone)
        .toInstant().toString(),
      location: item.location?.trim() ?? "",
      creator: {
        email: item.creator.email,
      },
      created: item.created
        ? Temporal.Instant.from(item.created).toString()
        : Temporal.Now.instant().toString(),
      updated: item.updated
        ? Temporal.Instant.from(item.updated).toString()
        : Temporal.Now.instant().toString(),
      liveMusic: false,
      lessons: false,
    };

    return normalizedEvent;
  }

  private async importEvents(events: GoogleCalendarEvent[]): Promise<void> {
    const eventStorage: EventStorage = new EventStorage();
    let successCount: number = 0;

    // Loop through Google Calendar items and map them to our schema
    for (const event of events) {
      const normalizedEvent: Event | undefined = this.normalizeEvent(event);

      if (!normalizedEvent) continue;

      // Save to event storage
      await eventStorage.set(normalizedEvent);
      successCount++;
      console.log(
        `✅ Imported: "${normalizedEvent.summary}" (${
          Temporal.Instant.from(normalizedEvent.start).toZonedDateTimeISO(
            event.start.timeZone,
          ).toLocaleString()
        })`,
      );
    }

    console.log(
      `\n🎉 Success! Successfully imported ${successCount} of ${events.length} events into events storage.`,
    );
  }

  private handleError(error: unknown): never {
    console.error("❌ Process failed:");

    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error(error);
    }

    Deno.exit(1);
  }

  public async import(): Promise<void> {
    try {
      // 1. Get the events URL
      const eventsUrl: URL = this.getEventsUrl();

      // 2. Fetch JSON data from the external URL
      const events: GoogleCalendarEvent[] = await this.fetchEvents(eventsUrl);

      // 3. Loop through events, map them to our schema and import them
      await this.importEvents(events);
    } catch (error) {
      this.handleError(error);
    }
  }
}
