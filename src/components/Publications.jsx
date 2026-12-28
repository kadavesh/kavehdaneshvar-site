import { useMemo, useState } from 'react';
import { publications, topics, selected } from '../data.js';

const ME = 'Daneshvar, K.';
const isSelected = (p) => selected.some((start) => p.title.startsWith(start));

function Authors({ text }) {
  const parts = text.split(ME);
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <strong className="me">{ME}</strong>}
        </span>
      ))}
    </>
  );
}

export default function Publications() {
  const [all, setAll] = useState(false);
  const [topic, setTopic] = useState('All');
  const [leadOnly, setLeadOnly] = useState(false);
  const [query, setQuery] = useState('');

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter(
      (p) =>
        (all || isSelected(p)) &&
        (topic === 'All' || p.topic === topic) &&
        (!leadOnly || p.lead) &&
        (!q || `${p.title} ${p.venue} ${p.authors} ${p.year}`.toLowerCase().includes(q))
    );
  }, [all, topic, leadOnly, query]);

  const reset = () => {
    setTopic('All');
    setLeadOnly(false);
    setQuery('');
  };

  return (
    <div className="pubs">
      {all && <div className="pub-controls">
        <div className="chips" role="group" aria-label="Filter by topic">
          {['All', ...topics].map((t) => (
            <button
              key={t}
              type="button"
              className="chip"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="pub-row">
          <label className="search">
            <span className="sr-only">Search publications</span>
            <input
              type="search"
              placeholder="Search titles, journals, authors"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label className="check">
            <input type="checkbox" checked={leadOnly} onChange={(e) => setLeadOnly(e.target.checked)} />
            First-author papers only
          </label>
        </div>
        <p className="muted small" aria-live="polite">
          Showing {shown.length} of {publications.length}
        </p>
      </div>}

      {shown.length === 0 ? (
        <div className="empty">
          <p>No publications match these filters.</p>
          <button type="button" className="text-button" onClick={reset}>Show all {publications.length}</button>
        </div>
      ) : (
        <ol className="pub-list">
          {shown.map((p, i) => {
            const newYear = i === 0 || shown[i - 1].year !== p.year;
            return (
              <li key={p.title} className="pub">
                <span className="year" aria-hidden={!newYear}>{newYear ? p.year : ''}</span>
                <div>
                  <a
                    className="pub-title"
                    href={`https://scholar.google.com/scholar?q=${encodeURIComponent(p.title)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {p.title}
                  </a>
                  <p className="pub-meta">
                    <Authors text={p.authors} /> <em>{p.venue}</em>, {p.year}.
                    {p.note && <span className="muted"> {p.note}.</span>}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
      <button
        type="button"
        className="text-button"
        aria-expanded={all}
        onClick={() => {
          setAll(!all);
          reset();
        }}
      >
        {all ? 'Show selected publications' : `Show all ${publications.length} publications`}
      </button>
    </div>
  );
}
