import { useRef, useState, type FormEvent } from 'react';
import { bookings, checkAvailability, roomLabel, type AvailabilityResult } from './booking';
import { explainAvailability, mockAdapter, type ExplanationResult } from './explain';
import { clockMinutes, durationValue, formatTime } from './requestWindow';

function simulatedFailure(): never {
  throw new Error('Simulated adapter failure.');
}

export default function App() {
  const [now, setNow] = useState('09:00');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [result, setResult] = useState<AvailabilityResult | null>(null);
  const [explainError, setExplainError] = useState('');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explanation, setExplanation] = useState<ExplanationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const generation = useRef(0);

  function clearExplanation() {
    generation.current += 1;
    setLoading(false);
    setExplanation(null);
    setExplainError('');
  }

  function clearCheck() {
    clearExplanation();
    setResult(null);
  }

  function check(event: FormEvent) {
    event.preventDefault();
    clearExplanation();
    setResult(checkAvailability({ start, durationMinutes, roomBlocked, now, bookings }));
  }

  async function explain() {
    if (!result || result.reasonCode === 'invalid_time') return;
    const current = ++generation.current;
    setLoading(true);
    try {
      const end = formatTime(clockMinutes(start) + durationValue(durationMinutes));
      const input = { roomLabel, start, end, isAvailable: result.isAvailable, reasonCode: result.reasonCode };
      const next = await explainAvailability(input, simulateFailure ? simulatedFailure : mockAdapter);
      if (current === generation.current) setExplanation(next);
    } catch (failure) {
      if (current === generation.current) {
        setExplainError(failure instanceof TypeError ? failure.message : 'Check the request and try again.');
      }
    } finally {
      if (current === generation.current) setLoading(false);
    }
  }

  const validationError = result && ['invalid_time', 'past_time', 'too_long'].includes(result.reasonCode);

  return (
    <main className="page">
      <header className="page-header">
        <p className="brand">Smart Campus</p>
        <h1>Room availability</h1>
        <p>Check a same-day request for {roomLabel}.</p>
      </header>
      <div className="layout">
        <section className="panel" aria-labelledby="request-heading">
          <h2 id="request-heading">Check a time</h2>
          <form onSubmit={check} onChange={clearCheck} noValidate>
            <div className="fields">
              <label>Start time
                <input name="start" type="time" value={start} onChange={e => setStart(e.target.value)} />
              </label>
              <label>Duration (minutes)
                <input name="durationMinutes" type="text" inputMode="numeric" value={durationMinutes}
                  aria-describedby="duration-hint" onChange={e => setDurationMinutes(e.target.value)} />
              </label>
            </div>
            <p className="hint" id="duration-hint">Enter 1 to 120 whole minutes.</p>
            <div className="fields context">
              <label>Current time
                <input name="now" type="time" value={now} onChange={e => setNow(e.target.value)} />
              </label>
              <label className="toggle">
                <input name="roomBlocked" type="checkbox" checked={roomBlocked}
                  onChange={e => setRoomBlocked(e.target.checked)} /> Room blocked
              </label>
            </div>
            <button type="submit">Check availability</button>
          </form>
        </section>
        <section className="panel schedule" aria-labelledby="schedule-heading">
          <h2 id="schedule-heading">Existing bookings</h2>
          <p>{roomLabel} · Fictional schedule</p>
          <ul>{bookings.map(b => (
            <li key={b.id}><strong>{b.id}</strong><span>{formatTime(b.start)}–{formatTime(b.end)}</span></li>
          ))}</ul>
        </section>
      </div>
      <div role="status" aria-live="polite">
        {result && (
          <section className={'result ' + (result.isAvailable ? 'available' : 'unavailable')}
            aria-label="Availability result">
            <h2>{validationError ? 'Validation error' : result.isAvailable ? 'Available' : 'Unavailable'}</h2>
            <dl>
              <div><dt>isAvailable</dt><dd>{String(result.isAvailable)}</dd></div>
              <div><dt>reasonCode</dt><dd>{result.reasonCode}</dd></div>
              <div className="message"><dt>message</dt><dd>{result.message}</dd></div>
            </dl>
          </section>
        )}
      </div>
      {result && result.reasonCode !== 'invalid_time' && (
        <details className="explain">
          <summary>Explain availability</summary>
          <div className="explain-controls">
            <button onClick={explain} disabled={loading}>{loading ? 'Explaining…' : 'Generate explanation'}</button>
            <label className="toggle"><input type="checkbox" checked={simulateFailure} onChange={e => {
              clearExplanation();
              setSimulateFailure(e.target.checked);
            }} /> Simulate API failure</label>
          </div>
          <div aria-live="polite">
            {explainError && <p role="alert">{explainError}</p>}
            {explanation && (
              <p><strong>{explanation.source === 'generated' ? 'Generated explanation (mock)' : 'Local fallback explanation'}</strong>
                <br />{explanation.explanation}</p>
            )}
          </div>
        </details>
      )}
    </main>
  );
}
