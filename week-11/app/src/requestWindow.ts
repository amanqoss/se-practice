export type WindowFailure = 'invalid_time' | 'past_time' | 'too_long';

// Candidate times are whole minutes on one day, with 1440 allowed as the end.
export function windowShapeFailure(start: number, end: number): 'invalid_time' | 'too_long' | null {
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || start >= end || end > 1440) {
    return 'invalid_time';
  }
  return end - start > 120 ? 'too_long' : null;
}

export function requestWindowFailure(start: number, end: number, now: number): WindowFailure | null {
  const shape = windowShapeFailure(start, end);
  if (shape === 'invalid_time') return shape;
  if (!(start > now)) return 'past_time';
  return shape;
}

export function validRequestWindow(start: number, end: number, now: number): boolean {
  return requestWindowFailure(start, end, now) === null;
}
