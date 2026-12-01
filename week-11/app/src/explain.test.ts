import { afterEach, expect, test, vi } from 'vitest';
import { availabilityReason, canBook, type BookingRequest } from './booking';
import { explainAvailability, mockAdapter, type ExplanationInput } from './explain';

const fixture: BookingRequest = {
  start: 660, end: 720, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }],
};

function inputFor(changes: Partial<BookingRequest> = {}): ExplanationInput {
  const request = { ...fixture, ...changes };
  const format = (minute: number) =>
    [Math.floor(minute / 60), minute % 60].map(n => String(n).padStart(2, '0')).join(':');
  return { roomLabel: 'Room A-101', start: format(request.start), end: format(request.end),
    isAvailable: canBook(request), reasonCode: availabilityReason(request) };
}

afterEach(() => vi.useRealTimers());

test('E1 F1: an adjacent request is available and explained as available', async () => {
  const input = inputFor();
  expect(input.reasonCode).toBe('available');
  const result = await explainAvailability(input, mockAdapter);
  expect(result.source).toBe('generated');
  expect(result.explanation).toMatch(/\bavailable\b/i);
});

test('E2 F2: the overlap explanation agrees with Unavailable', async () => {
  const input = inputFor({ start: 630, end: 690 });
  expect(input.reasonCode).toBe('overlap');
  const result = await explainAvailability(input, mockAdapter);
  expect(result.source).toBe('generated');
  expect(result.explanation).toMatch(/unavailable/i);
  expect(result.explanation).toMatch(/overlap/i);
});

test('E3 F2: a blocked room has a blocked reason', async () => {
  const input = inputFor({ blocked: true });
  expect(input.reasonCode).toBe('room_blocked');
  expect((await explainAvailability(input, mockAdapter)).explanation).toMatch(/block/i);
});

test('E4 F1: a reversed window is invalid_time', async () => {
  const input = inputFor({ start: 750, end: 720 });
  expect(input.reasonCode).toBe('invalid_time');
  expect(input.isAvailable).toBe(false);
  expect((await explainAvailability(input, mockAdapter)).source).toBe('generated');
});

test('E5 F1: a start before the supplied clock is past_time', async () => {
  const input = inputFor({ start: 480, end: 510 });
  expect(input.reasonCode).toBe('past_time');
  expect(input.isAvailable).toBe(false);
  expect((await explainAvailability(input, mockAdapter)).source).toBe('generated');
});

test('E6 F3: reject a blank room label before the adapter runs', async () => {
  const adapter = vi.fn(mockAdapter);
  await expect(explainAvailability({ ...inputFor(), roomLabel: '   ' }, adapter)).rejects.toThrow();
  expect(adapter).not.toHaveBeenCalled();
});

test('E7 F3: reject a 500-character label before the adapter runs', async () => {
  const adapter = vi.fn(mockAdapter);
  await expect(explainAvailability({ ...inputFor(), roomLabel: 'x'.repeat(500) }, adapter)).rejects.toThrow();
  expect(adapter).not.toHaveBeenCalled();
});

test('E8 F4: a silent adapter gives a local fallback at the deadline', async () => {
  vi.useFakeTimers();
  const input = inputFor();
  const silent = vi.fn(() => new Promise<never>(() => {}));
  const pending = explainAvailability(input, silent, 40);
  let settled = false;
  void pending.then(() => { settled = true; });
  await vi.advanceTimersByTimeAsync(39);
  expect(settled).toBe(false);
  await vi.advanceTimersByTimeAsync(1);
  expect(await pending).toMatchObject({ source: 'fallback', explanation: expect.stringMatching(/\bavailable\b/i) });
  expect(silent).toHaveBeenCalledTimes(1);
});

test('E9 F4: a throwing adapter preserves the blocked decision', async () => {
  const input = inputFor({ blocked: true });
  const result = await explainAvailability(input, () => { throw new Error('simulated outage'); });
  expect(result.source).toBe('fallback');
  expect(result.explanation).toMatch(/block/i);
  expect(input.isAvailable).toBe(false);
});

test('V1 F2: accept grounded model wording and discard invented or contradictory details', async () => {
  const examples = [
    [inputFor(), 'Available. Room A-101 is open for the full 11:00–12:00 period.'],
    [inputFor({ start: 630, end: 690 }), 'Unavailable. The 10:30–11:30 period for Room A-101 overlaps another time slot.'],
    [inputFor({ blocked: true }), 'Unavailable. Room A-101 is blocked for 11:00–12:00.'],
  ] as const;
  for (const [input, explanation] of examples) {
    expect(await explainAvailability(input, () => ({ explanation }))).toEqual({ source: 'generated', explanation });
  }
  const blocked = inputFor({ blocked: true });
  for (const explanation of [
    'Unavailable. Room A-101 is blocked for 12:00–13:00.',
    'Available. Room A-101 is open for the full 11:00–12:00 period.',
    'Unavailable. Room A-101 is blocked for maintenance.',
    'Unavailable. Room A-101 is blocked for 11:00–12:00. Ask Alex.',
  ]) {
    expect((await explainAvailability(blocked, () => ({ explanation }))).source).toBe('fallback');
  }
});

test('V2 F3: inconsistent window reasons are rejected before invoking an adapter', async () => {
  const adapter = vi.fn(mockAdapter);
  for (const inconsistent of [
    { start: '12:30', end: '12:00' },
    { start: '11:00', end: '13:01' },
    { isAvailable: false, reasonCode: 'too_long' },
    { isAvailable: false, reasonCode: 'invalid_time' },
  ]) {
    await expect(explainAvailability({ ...inputFor(), ...inconsistent }, adapter)).rejects.toThrow();
  }
  expect(adapter).not.toHaveBeenCalled();
});

test('V2 F1: whole-minute windows preserve the duration reason and earlier failure precedence', async () => {
  const long = inputFor({ start: 660, end: 781 });
  expect(long.reasonCode).toBe('too_long');
  expect((await explainAvailability(long)).explanation).toMatch(/two-hour limit/i);
  const pastAndLong = inputFor({ start: 480, end: 660 });
  expect(pastAndLong.reasonCode).toBe('past_time');
  expect((await explainAvailability(pastAndLong)).source).toBe('generated');
  expect((await explainAvailability(inputFor({ start: 1380, end: 1440 }))).source).toBe('generated');
});
