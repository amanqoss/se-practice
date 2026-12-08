import { clockMinutes, durationValue, formatTime, requestWindowFailure, type WindowFailure } from './requestWindow';

export type Interval = Readonly<{ start: number; end: number }>;
export type BookingRequest = {
  start: number; end: number; now: number; blocked: boolean; bookings: readonly Interval[];
};
export type ReasonCode = WindowFailure | 'room_blocked' | 'overlap' | 'available';

export const roomLabel = 'Room A-101';
export const bookings = Object.freeze([
  Object.freeze({ id: 'B1', start: 600, end: 660 }),
  Object.freeze({ id: 'B2', start: 840, end: 900 }),
]);

export type AvailabilityRequest = Readonly<{
  start: string;
  durationMinutes: string | number;
  roomBlocked: boolean;
  now: string;
  bookings: readonly Interval[];
}>;

export type AvailabilityResult = Readonly<{
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
}>;

function decision(reasonCode: ReasonCode, message: string): AvailabilityResult {
  return { isAvailable: reasonCode === 'available', reasonCode, message };
}

function evaluate({ start, end, now, blocked, bookings }: BookingRequest): AvailabilityResult {
  const failure = requestWindowFailure(start, end, now);
  if (failure === 'invalid_time') {
    if (!Number.isFinite(start)) return decision(failure, 'Enter a start time in HH:MM.');
    if (!Number.isFinite(now)) return decision(failure, 'Enter the current time in HH:MM.');
    if (end > 1440) return decision(failure, 'Shorten the duration so the request ends by 24:00.');
    return decision(failure, 'Enter a positive whole number of minutes.');
  }
  if (failure === 'past_time') return decision(failure, 'Choose a start time later than the current time.');
  if (failure === 'too_long') return decision(failure, 'A booking can last at most 120 minutes.');
  if (blocked) return decision('room_blocked', roomLabel + ' is blocked.');
  const conflict = bookings.find(booking => start < booking.end && end > booking.start);
  if (conflict) return decision('overlap', 'Overlaps the existing booking ' + formatTime(conflict.start) + '–' + formatTime(conflict.end) + '.');
  return decision('available', roomLabel + ' is available ' + formatTime(start) + '–' + formatTime(end) + '.');
}

export function checkAvailability(request: AvailabilityRequest): AvailabilityResult {
  const start = clockMinutes(request.start);
  return evaluate({
    start, end: start + durationValue(request.durationMinutes), now: clockMinutes(request.now),
    blocked: request.roomBlocked, bookings: request.bookings,
  });
}

// The earlier project calls the same rules with minute-based endpoints.
export function availabilityReason(request: BookingRequest): ReasonCode {
  return evaluate(request).reasonCode;
}

export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}
