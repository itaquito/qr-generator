import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { type CalendarValues, format } from './format.ts';

const event = (values: Partial<CalendarValues>): CalendarValues => ({
  title: 'Launch',
  location: '',
  description: '',
  allDay: false,
  startDate: '2026-12-07',
  startTime: '15:00',
  endDate: '',
  endTime: '',
  ...values,
});

/** The payload's content lines, which must be separated by CRLF. */
const lines = (payload: string) => payload.split('\r\n');

// Timed events are converted from the browser's timezone to UTC, so pin it.
beforeEach(() => {
  vi.stubEnv('TZ', 'UTC');
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('calendar format', () => {
  describe('required fields', () => {
    it('needs a title', () => {
      expect(format(event({ title: '' }))).toBe('');
    });

    it('needs a start date', () => {
      expect(format(event({ startDate: '' }))).toBe('');
      expect(format(event({ startDate: '', allDay: true }))).toBe('');
    });

    it('needs a start time unless the event is all day', () => {
      expect(format(event({ startTime: '' }))).toBe('');
      expect(format(event({ startTime: '', allDay: true }))).not.toBe('');
    });
  });

  describe('timed events', () => {
    it('builds a VEVENT with CRLF line breaks', () => {
      expect(format(event({}))).toBe(
        'BEGIN:VEVENT\r\n' +
          'SUMMARY:Launch\r\n' +
          'DTSTART:20261207T150000Z\r\n' +
          'END:VEVENT'
      );
    });

    it('adds DTEND when there is an end time', () => {
      expect(lines(format(event({ endTime: '16:30' })))).toContain(
        'DTEND:20261207T163000Z'
      );
    });

    it('ends on the start date unless another end date is given', () => {
      const payload = format(
        event({ endDate: '2026-12-08', endTime: '01:00' })
      );
      expect(lines(payload)).toContain('DTEND:20261208T010000Z');
    });

    it('ignores an end date without an end time', () => {
      const payload = format(event({ endDate: '2026-12-08' }));
      expect(payload).not.toContain('DTEND');
    });

    it('rejects events that end at or before their start', () => {
      expect(format(event({ endTime: '15:00' }))).toBe('');
      expect(format(event({ endTime: '14:59' }))).toBe('');
      expect(format(event({ endDate: '2026-12-06', endTime: '16:00' }))).toBe(
        ''
      );
    });

    it.each([
      ['America/Mexico_City', '15:00', 'DTSTART:20261207T210000Z'],
      ['America/New_York', '15:00', 'DTSTART:20261207T200000Z'],
      // Crosses back into the previous UTC day.
      ['Asia/Tokyo', '08:00', 'DTSTART:20261206T230000Z'],
    ])('converts local times in %s to UTC', (timezone, startTime, expected) => {
      vi.stubEnv('TZ', timezone);
      expect(lines(format(event({ startTime })))).toContain(expected);
    });

    it('converts using the offset in effect on the date (DST)', () => {
      vi.stubEnv('TZ', 'America/New_York');
      const summer = event({ startDate: '2026-07-01', startTime: '15:00' });
      expect(lines(format(summer))).toContain('DTSTART:20260701T190000Z');
    });
  });

  describe('all-day events', () => {
    it('uses the next day as the exclusive end of a one-day event', () => {
      expect(format(event({ allDay: true }))).toBe(
        'BEGIN:VEVENT\r\n' +
          'SUMMARY:Launch\r\n' +
          'DTSTART;VALUE=DATE:20261207\r\n' +
          'DTEND;VALUE=DATE:20261208\r\n' +
          'END:VEVENT'
      );
    });

    it('ends the day after the inclusive end date', () => {
      const payload = format(event({ allDay: true, endDate: '2026-12-31' }));
      expect(lines(payload)).toContain('DTEND;VALUE=DATE:20270101');
    });

    it('handles leap days', () => {
      const payload = format(
        event({ allDay: true, startDate: '2028-02-28', endDate: '2028-02-28' })
      );
      expect(lines(payload)).toContain('DTEND;VALUE=DATE:20280229');
    });

    it('ignores times', () => {
      const payload = format(
        event({ allDay: true, startTime: '10:00', endTime: '11:00' })
      );
      expect(payload).not.toContain('T10');
      expect(payload).not.toContain('T11');
    });

    it('does not depend on the timezone', () => {
      const utc = format(event({ allDay: true }));
      vi.stubEnv('TZ', 'Pacific/Kiritimati'); // UTC+14
      expect(format(event({ allDay: true }))).toBe(utc);
      vi.stubEnv('TZ', 'Pacific/Pago_Pago'); // UTC-11
      expect(format(event({ allDay: true }))).toBe(utc);
    });

    it('rejects an end date before the start date', () => {
      expect(format(event({ allDay: true, endDate: '2026-12-06' }))).toBe('');
    });
  });

  describe('optional fields', () => {
    it('adds the location and description before END', () => {
      const payload = format(
        event({ location: 'Room 4', description: 'Bring snacks' })
      );
      expect(lines(payload).slice(-3)).toEqual([
        'LOCATION:Room 4',
        'DESCRIPTION:Bring snacks',
        'END:VEVENT',
      ]);
    });

    it('escapes text values', () => {
      const payload = format(
        event({
          title: 'Launch; v2, final',
          location: 'Room 4, Floor 2',
          description: 'Agenda:\n1. Demo\r\n2. Q&A',
        })
      );
      expect(lines(payload)).toEqual(
        expect.arrayContaining([
          'SUMMARY:Launch\\; v2\\, final',
          'LOCATION:Room 4\\, Floor 2',
          'DESCRIPTION:Agenda:\\n1. Demo\\n2. Q&A',
        ])
      );
    });
  });
});
