import { useRef, useState } from 'react';

// A short RNA sequence. Moving across it reveals the complementary strand.
const SEQ = 'GGAUCCUAGCGAUUCGCAUGGACUUCGGUCCAUGCUAGCAUCGGAUACGCUAGG';
const PAIR = { A: 'U', U: 'A', G: 'C', C: 'G' };
const REACH = 6;

export default function Strand() {
  const ref = useRef(null);
  const [focus, setFocus] = useState(null);
  const [all, setAll] = useState(false);

  function locate(e) {
    const el = ref.current;
    const first = el && el.querySelector('.base');
    if (!first) return;
    const rect = el.getBoundingClientRect();
    const idx = Math.floor((e.clientX - rect.left) / first.getBoundingClientRect().width);
    setFocus(Math.max(0, Math.min(SEQ.length - 1, idx)));
  }

  function strength(i) {
    if (all) return 1;
    if (focus === null) return 0;
    return Math.max(0, 1 - Math.abs(i - focus) / REACH);
  }

  return (
    <figure className="strand-wrap">
      <div
        ref={ref}
        className="strand"
        role="img"
        tabIndex={0}
        aria-label="An RNA strand. Move the pointer across it, or focus it, to show the complementary bases."
        onPointerMove={locate}
        onPointerDown={locate}
        onPointerLeave={() => setFocus(null)}
        onFocus={() => setAll(true)}
        onBlur={() => setAll(false)}
      >
        <span className="end" aria-hidden="true">5′</span>
        <span className="bases" aria-hidden="true">
          {SEQ.split('').map((b, i) => (
            <span key={i} className="base" data-b={b} style={{ '--p': strength(i) }}>
              <span className="top">{b}</span>
              <span className="bond" />
              <span className="bottom">{PAIR[b]}</span>
            </span>
          ))}
        </span>
        <span className="end" aria-hidden="true">3′</span>
      </div>
      <figcaption className="strand-caption">Move across the strand to pair its bases.</figcaption>
    </figure>
  );
}
