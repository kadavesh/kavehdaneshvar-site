import { useState } from 'react';
import { lanes, spans, range } from '../data.js';
import { jumpTo } from '../jump.js';

const pct = (y) => ((y - range.from) / (range.to - range.from)) * 100;
const TICKS = [2008, 2012, 2016, 2020, 2024];

export default function Timeline() {
  const [active, setActive] = useState(null);

  return (
    <figure className="timeline" onMouseLeave={() => setActive(null)}>
      <figcaption className="sr-only">
        Career timeline from 2007 to today in three lanes: science, biotech leadership and venture creation.
      </figcaption>
      {lanes.map((lane) => (
        <div key={lane.id} className={`lane ${lane.id}`}>
          <span className="lane-label">{lane.label}</span>
          <div className="lane-track">
            {spans
              .filter((s) => s.lane === lane.id)
              .map((s) => (
                <button
                  key={s.name}
                  type="button"
                  className={`span${active === s ? ' on' : ''}`}
                  style={{ left: `${pct(s.from)}%`, width: `${pct(s.to) - pct(s.from)}%` }}
                  aria-label={`${s.name}, ${s.dates}`}
                  onMouseEnter={() => setActive(s)}
                  onFocus={() => setActive(s)}
                  onClick={() => {
                    setActive(s);
                    jumpTo(s.target);
                  }}
                >
                  <span className="span-text">{s.short}</span>
                </button>
              ))}
          </div>
        </div>
      ))}
      <div className="axis" aria-hidden="true">
        <div className="lane-track">
          {TICKS.map((t) => (
            <span key={t} style={{ left: `${pct(t)}%` }}>{t}</span>
          ))}
        </div>
      </div>
      <p className="readout" aria-live="polite">
        {active ? (
          <>
            <strong>{active.name}</strong> <span className="muted">{active.dates}</span>
          </>
        ) : (
          <span className="muted">Select a bar to see the role.</span>
        )}
      </p>
    </figure>
  );
}
