import { useRef, useState } from 'react';
import { availabilityReason } from './booking';
import { explainAvailability, mockAdapter, type ExplanationInput, type ExplanationResult } from './explain';

const room = { name: 'Room A-101', bookings: [{ start: 600, end: 660 }] };

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

function simulatedFailure(): never {
  throw new Error('Simulated adapter failure.');
}

export default function App() {
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<ExplanationInput | null>(null);
  const [error, setError] = useState('');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explanation, setExplanation] = useState<ExplanationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const generation = useRef(0);

  function clearExplanation() {
    generation.current += 1;
    setLoading(false);
    setExplanation(null);
  }

  function clearCheck() {
    clearExplanation();
    setError('');
    setResult(null);
  }

  function check() {
    clearCheck();
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const requestedEnd = endOfDay ? '24:00' : end;
    const reasonCode = availabilityReason({
      start: toMinutes(start), end: toMinutes(requestedEnd), now: toMinutes(now), blocked, bookings: room.bookings,
    });
    if (reasonCode === 'invalid_time') setError('The end time must be after the start time.');
    setResult({ roomLabel: room.name, start, end: requestedEnd, isAvailable: reasonCode === 'available', reasonCode });
  }

  async function explain() {
    if (!result) return;
    const current = ++generation.current;
    setLoading(true);
    try {
      const next = await explainAvailability(result, simulateFailure ? simulatedFailure : mockAdapter);
      if (current === generation.current) setExplanation(next);
    } catch (failure) {
      if (current === generation.current) {
        setError(failure instanceof TypeError ? failure.message : 'Check the request and try again.');
      }
    } finally {
      if (current === generation.current) setLoading(false);
    }
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <h2>{room.name}</h2>
      <div className="row" onChange={clearCheck}>
        <label>Current time<input type="time" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {error && <p role="alert" className="error">{error}</p>}
      {result && (
        <section aria-label="Availability result">
          <p className={`result ${result.isAvailable ? 'available' : 'unavailable'}`} role="status">
            Confirmed status: <strong>{result.isAvailable ? 'Available' : 'Unavailable'}</strong>
          </p>
          <div className="explain-controls">
            <button onClick={explain} disabled={loading}>{loading ? 'Explaining…' : 'Explain availability'}</button>
            <label><input type="checkbox" checked={simulateFailure} onChange={e => {
              clearExplanation();
              setSimulateFailure(e.target.checked);
            }} /> Simulate API failure</label>
          </div>
          <div aria-live="polite">
            {explanation && (
              <div className="explanation">
                <strong>{explanation.source === 'generated' ? 'Generated explanation (mock)' : 'Local fallback explanation'}</strong>
                <p>{explanation.explanation}</p>
              </div>
            )}
          </div>
        </section>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.map(b => <li key={b.start}>{fmt(b.start)}–{fmt(b.end)}</li>)}</ul>
    </main>
  );
}
