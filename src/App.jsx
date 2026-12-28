import { profile, discoveries, earlier, talks, patents, service, education } from './data.js';
import ThemeToggle from './components/ThemeToggle.jsx';
import Timeline from './components/Timeline.jsx';
import Record from './components/Record.jsx';
import Publications from './components/Publications.jsx';

const scholarSearch = (q) => `https://scholar.google.com/scholar?q=${encodeURIComponent(q)}`;

function LinkedIn() {
  if (!profile.linkedin) {
    return <span className="button pending">LinkedIn link to be added</span>;
  }
  return (
    <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">
      Connect on LinkedIn
    </a>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <div className="section-body">{children}</div>
    </section>
  );
}

function Rows({ items }) {
  return (
    <ul className="rows">
      {items.map(({ when, what, where }) => (
        <li key={what + when}>
          <span className="when">{when}</span>
          <span>
            {what}
            <span className="where">{where}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="masthead">
        <nav aria-label="Sections">
          <a href="#track-record">Track record</a>
          <a href="#science">Science</a>
          <a href="#work">Work</a>
          <a href="#background">Background</a>
        </nav>
        <ThemeToggle />
      </header>

      <main id="main">
        <div className="hero">
          <h1>
            {profile.name}, <span className="credential">{profile.credential}</span>
          </h1>
          <p className="lede">{profile.lede}</p>
          <div className="hero-foot">
            <p className="role">{profile.role}</p>
            <LinkedIn />
          </div>
          <Timeline />
        </div>

        <Section id="track-record" title="Track record">
          <Record />
        </Section>

        <Section id="science" title="Science">
          {discoveries.map((d) => (
            <article key={d.name} className="discovery">
              <h3>
                <span className="gene">{d.name}</span>
                {d.title}
              </h3>
              <p>{d.text}</p>
              <p className="small">
                <a href={scholarSearch(d.query)} target="_blank" rel="noreferrer">{d.source}</a>
              </p>
            </article>
          ))}
        </Section>

        <Section id="work" title="Work">
          <h3 className="sub">Publications</h3>
          <Publications />
          <p>
            <a href={profile.scholar} target="_blank" rel="noreferrer">Full list and citations on Google Scholar</a>
          </p>

          <h3 className="sub">Patent applications</h3>
          <ul className="plain">
            {patents.map((p) => (
              <li key={p.title}>
                {p.title}
                <span className="where">{p.org}</span>
              </li>
            ))}
          </ul>

          <h3 className="sub">Selected talks</h3>
          <Rows
            items={talks.map((t) => ({
              when: t.year,
              what: t.title,
              where: `${t.place}${t.invited ? ', invited' : ''}`,
            }))}
          />
        </Section>

        <Section id="background" title="Background">
          <h3 className="sub">Earlier roles</h3>
          <Rows items={earlier.map((e) => ({ when: e.dates, what: e.role, where: e.org }))} />
          <h3 className="sub">Teaching and advising</h3>
          <Rows items={service.map((s) => ({ when: s.years, what: s.title, where: s.text }))} />
          <h3 className="sub">Education</h3>
          <Rows
            items={education.map((e) => ({
              when: e.years,
              what: `${e.degree} (${e.field.toLowerCase()})`,
              where: e.school,
            }))}
          />
        </Section>
      </main>

      <footer className="footer">
        <LinkedIn />
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </>
  );
}
