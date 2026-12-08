export type WindowFailure = 'invalid_time' | 'past_time' | 'too_long';

export function clockMinutes(value: string): number {
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return NaN;
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
}

export function durationValue(value: string | number): number {
  if (typeof value === 'number') return Number.isInteger(value) ? value : NaN;
  const text = value.trim();
  if (!/^[+-]?\d+(?:\.0+)?$/.test(text)) return NaN;
  return Number(text);
}

export function formatTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  return [hours, minutes % 60].map(value => String(value).padStart(2, '0')).join(':');
}

// Candidate times are whole minutes on one day, with 1440 allowed as the end.
export function windowShapeFailure(start: number, end: number): 'invalid_time' | 'too_long' | null {
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || start >= end || end > 1440) {
    return 'invalid_time';
  }
  return end - start > 120 ? 'too_long' : null;
}

export function requestWindowFailure(start: number, end: number, now: number): WindowFailure | null {
  const shape = windowShapeFailure(start, end);
  if (shape === 'invalid_time' || !Number.isInteger(now) || now < 0 || now >= 1440) return 'invalid_time';
  if (start <= now) return 'past_time';
  return shape;
}

export function validRequestWindow(start: number, end: number, now: number): boolean {
  return requestWindowFailure(start, end, now) === null;
}
