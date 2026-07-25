import { EventStorage } from "@utils/EventStorage.ts";

export interface Config {
  timeZone: string;
  locale: string;
  calendarId: Email;
  calendarKey: string;
  eventStorage: EventStorage;
  title: string;
  url: string;
}

export type IsoDate = string;

export type Email = `${string}@${string}`;

export interface Creator {
  email: Email;
  displayName?: string;
}

export type RecurrenceRule = string;

export interface Event {
  id: string;
  created: IsoDate;
  updated: IsoDate;
  summary: string;
  status: "active" | "in-progress" | "cancelled";
  description: string;
  location: string;
  creator: Creator;
  start: IsoDate;
  end: IsoDate;
  recurrence?: RecurrenceRule;
  liveMusic: boolean;
  lessons: boolean;
}

export interface GoogleCalendarEvent {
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
