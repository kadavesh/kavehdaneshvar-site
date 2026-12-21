import { useState } from 'react';
import { experience } from '../data.js';

function Entry({ item, index }) {
  const [open, setOpen] = useState(false);
  const has = item.details.length > 0;
  const panelId = `work-panel-${index}`;
  const isCurrent = item.end === 'Present';

  return (
    <li className={`entry${isCurrent ? ' current' : ''}`}>
      <p className="entry-dates">
        {item.start} to {item.end}
      </p>
      <div className="entry-main">
        <h3 className="entry-title">
          {item.role}
          <span className="entry-org">{item.org}</span>
        </h3>
        {item.note && <p className="muted small">{item.note}</p>}
        <p className="prose">{item.summary}</p>
        {has && (
          <>
            <button
              type="button"
              className="text-button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen(!open)}
            >
              {open ? 'Hide details' : 'Show details'}
            </button>
            <div id={panelId} className={`reveal${open ? ' open' : ''}`} inert={!open}>
              <ul className="details">
                {item.details.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
          </>
        )}
      </div>
    </li>
  );
}

export default function Work() {
  return (
    <>
      <p className="prose muted work-intro">From academic research to founding and building companies.</p>
      <ol className="timeline">
        {experience.map((item, i) => <Entry key={item.org + item.start} item={item} index={i} />)}
      </ol>
    </>
  );
}
