'use client';
import { useState } from 'react';

const PAUSE_AT = 22, PAUSE_LEN = 6, AWAY_AT = 41, AWAY_LEN = 3;
const clock = (m: number) => `${m >= 60 ? 5 : 4}:${String(m % 60).padStart(2, '0')} pm`;

export default function StudyHour() {
  const [now, setNow] = useState(34);
  const [pause, setPause] = useState(true);
  const [away, setAway] = useState(false);
  const [sent, setSent] = useState<number | null>(null);

  // The pause stops the study clock, so the brief starts later by the length of the pause.
  const briefAt = 60 + (pause ? PAUSE_LEN : 0);
  const end = briefAt + 15;
  const pausedSoFar = pause ? Math.min(PAUSE_LEN, Math.max(0, now - PAUSE_AT)) : 0;
  const studied = Math.min(60, now - pausedSoFar);
  const paused = pause && now >= PAUSE_AT && now < PAUSE_AT + PAUSE_LEN;
  const gone = away && now >= AWAY_AT && now < AWAY_AT + AWAY_LEN;
  const writing = now >= briefAt;
  const submitted = sent !== null && now >= sent;
  const state = submitted ? 'Brief sent' : writing ? 'Writing the brief' : paused ? 'Paused' : gone ? 'Left the app' : 'Studying';
  const left = submitted ? 0 : writing ? Math.max(0, end - now) : 60 - studied;

  const events = [
    { at: 0, text: 'Started studying' },
    ...(pause ? [{ at: PAUSE_AT, text: 'Paused' }, { at: PAUSE_AT + PAUSE_LEN, text: `Resumed after ${PAUSE_LEN} minutes` }] : []),
    ...(away ? [{ at: AWAY_AT, text: `Back to home for ${AWAY_LEN} minutes` }] : []),
    { at: briefAt, text: 'Hour finished, 15 minutes to write' },
    ...(sent !== null ? [{ at: sent, text: 'Brief submitted' }] : []),
  ].filter((e) => e.at <= now).sort((a, b) => a.at - b.at);

  const change = (fn: () => void) => { fn(); setSent(null); };

  return (
    <section className="hour wrap" id="hour">
      <h2 data-rise>Try one study hour</h2>
      <p className="lead" data-rise>Drag through the hour. The list on the right is what a parent or teacher sees.</p>
      <div className="hour-grid" data-rise>
        <div className={`dial ${writing ? 'writing' : ''}`}>
          <p className="state" aria-live="polite">{state}</p>
          <p className="big">{left}<span> min left</span></p>
          <div className="meter"><i style={{ transform: `scaleX(${studied / 60})` }} /></div>
          <label htmlFor="minute">Time now, {clock(now)}</label>
          <input id="minute" type="range" min={0} max={end} value={Math.min(now, end)} onChange={(e) => setNow(Number(e.target.value))} />
          <div className="chips">
            <button type="button" aria-pressed={pause} onClick={() => change(() => setPause(!pause))}>Take a pause</button>
            <button type="button" aria-pressed={away} onClick={() => change(() => setAway(!away))}>Leave the app</button>
            <button type="button" className="send" disabled={!writing || submitted} onClick={() => setSent(now)}>Send the brief</button>
          </div>
        </div>
        <ol className="log" aria-label="Timeline">
          {events.map((e) => (
            <li key={e.text}><time>{clock(e.at)}</time><span>{e.text}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
