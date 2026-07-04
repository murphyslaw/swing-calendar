export interface Config {
  timeZone: string;
  locale: string;
  calendarId: Email;
  calendarKey: string;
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
  status: "confirmed";
  created: IsoDate;
  updated: IsoDate;
  summary: string;
  description: string;
  location: string;
  creator: Creator;
  start: IsoDate;
  end: IsoDate;
  recurrence?: RecurrenceRule;
  eventType: "default";
  liveMusic: boolean;
  lessons: boolean;
}
