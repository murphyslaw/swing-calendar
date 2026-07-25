import type { Event } from "@/types.d.ts";
import { config } from "@/utils/config.ts";
import type { IKeyValueStore } from "@utils/KeyValueStore.ts";

export class EventStorage {
  static #instance: EventStorage;
  private static EVENTS_KEY = "events";
  private static EVENTS_BY_DATE_KEY = "events_by_date";

  private constructor(private kv: IKeyValueStore) {}

  public static instance(
    kv: IKeyValueStore,
  ): EventStorage {
    if (!EventStorage.#instance) {
      EventStorage.#instance = new EventStorage(kv);
    }

    return EventStorage.#instance;
  }

  /**
   * Save or update an event
   *
   * @param event
   */
  public async set(event: Event): Promise<void> {
    const key = [EventStorage.EVENTS_KEY, event.id];

    const date: string = Temporal.Instant.from(event.start)
      .toZonedDateTimeISO(config.timeZone)
      .toPlainDateTime()
      .toString();

    const dateKey = [EventStorage.EVENTS_BY_DATE_KEY, date, event.id];

    await this.kv.atomic().set(key, event).set(dateKey, event).commit();
  }

  /**
   * Get a single event by ID
   *
   * @param id
   */
  public async get(id: Event["id"]): Promise<Event | null> {
    const result = await this.kv.get<Event>([EventStorage.EVENTS_KEY, id]);

    return result.value;
  }

  /**
   * List all events (sorted by date chronologically)
   */
  public async list(): Promise<Event[]> {
    const iter = this.kv.list<Event>({
      prefix: [EventStorage.EVENTS_BY_DATE_KEY],
    });
    const events: Event[] = [];

    for await (const result of iter) {
      events.push(result.value);
    }

    return events;
  }

  /**
   * Delete an event
   *
   * @param event
   */
  public async delete(event: Event): Promise<void> {
    const date: string = Temporal.Instant.from(event.start)
      .toZonedDateTimeISO(config.timeZone)
      .toPlainDateTime()
      .toString();

    await this.kv.atomic().delete([EventStorage.EVENTS_KEY, event.id]).delete([
      EventStorage.EVENTS_BY_DATE_KEY,
      date,
      event.id,
    ]).commit();
  }
}
