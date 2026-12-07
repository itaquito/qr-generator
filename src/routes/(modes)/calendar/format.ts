import { escapeVText } from '#lib/qr/escape.ts';

export interface CalendarValues {
  title: string;
  location: string;
  description: string;
  allDay: boolean;
  /** `YYYY-MM-DD`, as given by `<input type="date">`. */
  startDate: string;
  /** `HH:mm`, as given by `<input type="time">`. */
  startTime: string;
  /** Defaults to `startDate` when empty. */
  endDate: string;
  endTime: string;
}

/** `2026-12-07` → `20261207`. */
const compactDate = (date: string) => date.replaceAll('-', '');

/** A local date and time in the browser's timezone → `20261207T150000Z`. */
function toUTC(date: string, time: string) {
  const iso = new Date(`${date}T${time}`).toISOString();
  return `${iso.slice(0, 19).replace(/[-:]/g, '')}Z`;
}

/** `2026-12-07` → `2026-12-08`. */
function nextDay(date: string) {
  const day = new Date(`${date}T00:00Z`);
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
}

/**
 * Builds a VEVENT payload, or an empty string if the title or start is
 * missing, or the event ends before it starts.
 *
 * All-day events use the inclusive end date the user picked, stored as the
 * exclusive next day as iCalendar requires. Timed events without an end time
 * have no DTEND.
 */
export function format(values: CalendarValues) {
  const { title, location, description, allDay, startDate, startTime } = values;
  const endDate = values.endDate || startDate;

  if (title === '' || startDate === '') return '';
  if (!allDay && startTime === '') return '';

  const lines = ['BEGIN:VEVENT', `SUMMARY:${escapeVText(title)}`];

  if (allDay) {
    if (endDate < startDate) return '';

    lines.push(
      `DTSTART;VALUE=DATE:${compactDate(startDate)}`,
      `DTEND;VALUE=DATE:${compactDate(nextDay(endDate))}`
    );
  } else {
    const start = toUTC(startDate, startTime);
    lines.push(`DTSTART:${start}`);

    if (values.endTime !== '') {
      const end = toUTC(endDate, values.endTime);
      if (end <= start) return '';

      lines.push(`DTEND:${end}`);
    }
  }

  if (location !== '') lines.push(`LOCATION:${escapeVText(location)}`);
  if (description !== '') {
    lines.push(`DESCRIPTION:${escapeVText(description)}`);
  }

  lines.push('END:VEVENT');

  return lines.join('\r\n');
}
