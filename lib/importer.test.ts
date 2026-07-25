import { Importer } from "@/lib/importer.ts";
import { Config, Event, GoogleCalendarEvent } from "@/types.d.ts";
import { assertEquals, assertRejects } from "@std/assert";
import { spy, Stub, stub } from "@std/testing/mock";
import calendarProviderResponse from "@tests/fixtures/events.json" with {
  type: "json",
};
import { config } from "@utils/config.ts";

function stubFetch(response: Response): Stub {
  return stub(
    globalThis,
    "fetch",
    () => Promise.resolve(response),
  );
}

function stubConsole(property: keyof Console): Stub {
  return stub(console, property, () => "");
}

Deno.test("importer", async (t) => {
  const importer: Importer = new Importer(config);

  using _consoleLogStub: Stub = stubConsole("log");
  using _consoleWarnStub: Stub = stubConsole("warn");
  using _consoleErrorStub: Stub = stubConsole("error");

  await t.step("rejects on fetch error", async () => {
    const response: Response = new Response(null, {
      status: 400,
      statusText: "status text",
    });

    using _fetchStub: Stub = stubFetch(response);

    await assertRejects(
      () => importer.import(),
      Error,
      `HTTP Error! Status: ${response.status} ${response.statusText}`,
    );
  });

  await t.step("rejects on missing items", async () => {
    const body: BodyInit = JSON.stringify({});
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    await assertRejects(
      () => importer.import(),
      Error,
      "Invalid JSON structure: 'items' array not found.",
    );
  });

  await t.step("rejects on items type mismatch", async () => {
    const body: BodyInit = JSON.stringify({ items: "not an array" });
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    await assertRejects(
      () => importer.import(),
      Error,
      "Invalid JSON structure: 'items' array not found.",
    );
  });

  await t.step("fetches events from calendar provider", async () => {
    const body: BodyInit = JSON.stringify({ items: [] });
    const response: Response = new Response(body);
    using fetchStub: Stub = stubFetch(response);

    await importer.import();

    const timeMin: Temporal.ZonedDateTime = Temporal.Now.zonedDateTimeISO(
      config.timeZone,
    ).startOfDay()
      .round(
        "seconds",
      );
    const timeMax: Temporal.ZonedDateTime = timeMin.add({ days: 7 + 1 });
    const calendarId: Config["calendarId"] = config.calendarId;
    const url: URL = new URL(
      `/calendar/v3/calendars/${calendarId}/events`,
      "https://clients6.google.com",
    );

    url.searchParams.set("calendarId", calendarId);
    url.searchParams.set("singleEvents", "true");
    url.searchParams.set("eventTypes", "default");
    url.searchParams.set("timeZone", config.timeZone);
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
    url.searchParams.set("key", config.calendarKey);

    assertEquals(fetchStub.calls[0].args, [url, {
      headers: {
        "Accept": "application/json",
      },
    }]);
  });

  await t.step("stores events", async () => {
    const body: BodyInit = JSON.stringify(calendarProviderResponse);
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    using eventStorageSpy = spy(config.eventStorage, "set");

    await importer.import();

    assertEquals(
      eventStorageSpy.calls.length,
      calendarProviderResponse.items.length,
    );

    const responseEvent: GoogleCalendarEvent =
      calendarProviderResponse.items[0];

    const event: Event = {
      id: responseEvent.id,
      summary: responseEvent.summary,
      status: "active",
      description: responseEvent.description,
      start: Temporal.Instant.from(responseEvent.start.dateTime)
        .toZonedDateTimeISO(
          responseEvent.start.timeZone,
        ).toInstant().toString(),
      end: Temporal.Instant.from(responseEvent.end.dateTime).toZonedDateTimeISO(
        responseEvent.end.timeZone,
      )
        .toInstant().toString(),
      location: responseEvent.location!,
      creator: {
        email: responseEvent.creator.email as Event["creator"]["email"],
      },
      created: Temporal.Instant.from(responseEvent.created).toString(),
      updated: Temporal.Instant.from(responseEvent.updated).toString(),
      liveMusic: false,
      lessons: false,
    };

    assertEquals(eventStorageSpy.calls[0].args, [event]);
  });

  await t.step("skips unconfirmed events", async () => {
    const raw = structuredClone(calendarProviderResponse);
    raw.items = [raw.items[0]];
    raw.items[0].status = "unconfirmed";
    const body: BodyInit = JSON.stringify(raw);
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    using eventStorageSpy = spy(config.eventStorage, "set");

    await importer.import();

    assertEquals(eventStorageSpy.calls.length, 0);
  });

  await t.step("skips events without start date", async () => {
    const raw = structuredClone(calendarProviderResponse);
    raw.items = [raw.items[0]];
    raw.items[0].start.dateTime = "";
    const body: BodyInit = JSON.stringify(raw);
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    using eventStorageSpy = spy(config.eventStorage, "set");

    await importer.import();

    assertEquals(eventStorageSpy.calls.length, 0);
  });

  await t.step("skips events without end date", async () => {
    const raw = structuredClone(calendarProviderResponse);
    raw.items = [raw.items[0]];
    raw.items[0].end.dateTime = "";
    const body: BodyInit = JSON.stringify(raw);
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    using eventStorageSpy = spy(config.eventStorage, "set");

    await importer.import();

    assertEquals(eventStorageSpy.calls.length, 0);
  });

  await t.step("skips events without summary", async () => {
    const raw = structuredClone(calendarProviderResponse);
    raw.items = [raw.items[0]];
    raw.items[0].summary = "";
    const body: BodyInit = JSON.stringify(raw);
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    using eventStorageSpy = spy(config.eventStorage, "set");

    await importer.import();

    assertEquals(eventStorageSpy.calls.length, 0);
  });

  await t.step("skips events without creator email", async () => {
    const raw = structuredClone(calendarProviderResponse);
    raw.items = [raw.items[0]];
    raw.items[0].creator.email = "";
    const body: BodyInit = JSON.stringify(raw);
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    using eventStorageSpy = spy(config.eventStorage, "set");

    await importer.import();

    assertEquals(eventStorageSpy.calls.length, 0);
  });

  await t.step("skips events without valid creator email", async () => {
    const raw = structuredClone(calendarProviderResponse);
    raw.items = [raw.items[0]];
    raw.items[0].creator.email = "invalid creator email";
    const body: BodyInit = JSON.stringify(raw);
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    using eventStorageSpy = spy(config.eventStorage, "set");

    await importer.import();

    assertEquals(eventStorageSpy.calls.length, 0);
  });

  await t.step("sets cancelled status", async () => {
    const raw = structuredClone(calendarProviderResponse);
    raw.items = [raw.items[0]];
    raw.items[0].summary = "cancelled event";
    const body: BodyInit = JSON.stringify(raw);
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    using eventStorageSpy = spy(config.eventStorage, "set");

    await importer.import();

    assertEquals(eventStorageSpy.calls.length, 1);
    assertEquals(eventStorageSpy.calls[0].args[0].status, "cancelled");
  });

  await t.step("trims summary", async () => {
    const raw = structuredClone(calendarProviderResponse);
    raw.items = [raw.items[0]];
    raw.items[0].summary = "    summary with whitespace    ";
    const body: BodyInit = JSON.stringify(raw);
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    using eventStorageSpy = spy(config.eventStorage, "set");

    await importer.import();

    assertEquals(eventStorageSpy.calls.length, 1);
    assertEquals(
      eventStorageSpy.calls[0].args[0].summary,
      "summary with whitespace",
    );
  });

  await t.step("trims description", async () => {
    const raw = structuredClone(calendarProviderResponse);
    raw.items = [raw.items[0]];
    raw.items[0].description = "    description with whitespace    ";
    const body: BodyInit = JSON.stringify(raw);
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    using eventStorageSpy = spy(config.eventStorage, "set");

    await importer.import();

    assertEquals(eventStorageSpy.calls.length, 1);
    assertEquals(
      eventStorageSpy.calls[0].args[0].description,
      "description with whitespace",
    );
  });

  await t.step("trims location", async () => {
    const raw = structuredClone(calendarProviderResponse);
    raw.items = [raw.items[0]];
    raw.items[0].location = "    location with whitespace    ";
    const body: BodyInit = JSON.stringify(raw);
    const response: Response = new Response(body);
    using _fetchStub: Stub = stubFetch(response);

    using eventStorageSpy = spy(config.eventStorage, "set");

    await importer.import();

    assertEquals(eventStorageSpy.calls.length, 1);
    assertEquals(
      eventStorageSpy.calls[0].args[0].location,
      "location with whitespace",
    );
  });
});
