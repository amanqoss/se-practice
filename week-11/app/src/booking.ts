import { requestWindowFailure, type WindowFailure } from './requestWindow';

export type Interval = { start: number; end: number };
export type BookingRequest = {
  start: number; end: number; now: number; blocked: boolean; bookings: Interval[];
};
export type ReasonCode = WindowFailure | 'room_blocked' | 'overlap' | 'available';

export function availabilityReason({ start, end, now, blocked, bookings }: BookingRequest): ReasonCode {
  const invalidWindow = requestWindowFailure(start, end, now);
  if (invalidWindow) return invalidWindow;
  if (blocked) return 'room_blocked';
  for (const booking of bookings) {
    if (start < booking.end && end > booking.start) return 'overlap';
  }
  return 'available';
}

export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}
