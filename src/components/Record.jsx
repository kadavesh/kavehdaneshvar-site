import { useState } from 'react';
import { record } from '../data.js';

function Entry({ item }) {
  const [open, setOpen] = useState(false);
  const panel = `${item.id}-details`;
  return (
    <article id={item.id} className={`entry ${item.lane}`}>
      <header className="entry-head">
        <h3>{item.org}</h3>
        <p className="muted">{item.dates}</p>
      </header>
      <p className="entry-role">{item.role}</p>
      <p className="outcome">{item.outcome}</p>
      {item.details.length > 0 && (
        <>
          <button
            type="button"
            className="text-button"
            aria-expanded={open}
            aria-controls={panel}
            onClick={() => setOpen(!open)}
          >
            {open ? 'Hide details' : 'Show details'}
          </button>
          <ul id={panel} className="details" hidden={!open}>
            {item.details.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </>
      )}
    </article>
  );
}

export default function Record() {
  return record.map((item) => <Entry key={item.id} item={item} />);
}
