import { describe, expect, test } from 'vitest';
import { bookings, checkAvailability, type AvailabilityRequest, type ReasonCode } from './booking';

const request: AvailabilityRequest = {
  start: '11:30',
  durationMinutes: '60',
  roomBlocked: false,
  now: '09:00',
  bookings,
};

type Example = {
  id: string;
  changes: Partial<AvailabilityRequest>;
  code: ReasonCode;
  message: RegExp;
};

const cases: Example[] = [
  { id: 'T1', changes: {}, code: 'available', message: /11:30–12:30/ },
  { id: 'T2', changes: { start: '10:30' }, code: 'overlap', message: /10:00–11:00/ },
  { id: 'T3', changes: { roomBlocked: true }, code: 'room_blocked', message: /blocked/i },
  { id: 'T4', changes: { durationMinutes: '0' }, code: 'invalid_time', message: /positive whole number/i },
  { id: 'T5', changes: { durationMinutes: '121' }, code: 'too_long', message: /120/ },
  { id: 'T6', changes: { start: '08:00', durationMinutes: '30' }, code: 'past_time', message: /later/i },
  { id: 'T7', changes: { start: '13:00' }, code: 'available', message: /13:00–14:00/ },
];

describe('Week 12 availability contract', () => {
  test.each(cases)('$id returns $code', ({ changes, code, message }) => {
    expect(checkAvailability({ ...request, ...changes })).toEqual({
      isAvailable: code === 'available',
      reasonCode: code,
      message: expect.stringMatching(message),
    });
  });

  test('T8 keeps the original timetable after T1 through T7', () => {
    const original = [
      { id: 'B1', start: 600, end: 660 },
      { id: 'B2', start: 840, end: 900 },
    ];
    expect(bookings).toEqual(original);
    for (const { changes } of cases) checkAvailability({ ...request, ...changes });
    expect(bookings).toEqual(original);
  });

  test.each(['1.5', '', 'abc', '-12'])('rejects duration %j', durationMinutes => {
    expect(checkAvailability({ ...request, durationMinutes }).reasonCode).toBe('invalid_time');
  });

  test.each(['', '9:30', '24:00', '10:60'])('rejects %j as start or current time', value => {
    expect(checkAvailability({ ...request, start: value }).reasonCode).toBe('invalid_time');
    expect(checkAvailability({ ...request, now: value }).reasonCode).toBe('invalid_time');
  });

  test('120 minutes is valid and an interval can end exactly at 24:00', () => {
    expect(checkAvailability({ ...request, start: '22:00', durationMinutes: 120 })).toEqual({
      isAvailable: true, reasonCode: 'available', message: expect.stringContaining('22:00–24:00'),
    });
  });

  test('an end after midnight takes precedence over the 120-minute limit', () => {
    expect(checkAvailability({ ...request, start: '22:00', durationMinutes: 121 }).reasonCode)
      .toBe('invalid_time');
  });

  test('an invalid duration takes precedence over the start equaling now', () => {
    expect(checkAvailability({ ...request, start: request.now, durationMinutes: 0 }).reasonCode)
      .toBe('invalid_time');
  });

  test('start equal to the current time takes precedence over excess duration', () => {
    expect(checkAvailability({ ...request, start: request.now, durationMinutes: 121 }).reasonCode)
      .toBe('past_time');
  });

  test('excess duration takes precedence over a blocked or occupied room', () => {
    expect(checkAvailability({ ...request, start: '14:00', durationMinutes: 121, roomBlocked: true }).reasonCode)
      .toBe('too_long');
  });

  test('blocked status takes precedence over overlap with B2', () => {
    const occupied = { ...request, start: '14:30' };
    expect(checkAvailability(occupied)).toMatchObject({
      reasonCode: 'overlap', message: expect.stringContaining('14:00–15:00'),
    });
    expect(checkAvailability({ ...occupied, roomBlocked: true }).reasonCode).toBe('room_blocked');
    expect(checkAvailability({ ...request, start: '15:00' }).reasonCode).toBe('available');
  });
});
