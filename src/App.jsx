import { profile, about, talks, patents, service, education } from './data.js';
import ThemeToggle from './components/ThemeToggle.jsx';
import Strand from './components/Strand.jsx';
import Work from './components/Work.jsx';
import Publications from './components/Publications.jsx';
import Contact from './components/Contact.jsx';

function Section({ id, title, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section-title">{title}</h2>
      <div className="section-body">{children}</div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="masthead">
        <a className="monogram" href="#top" aria-label="Kaveh Daneshvar, home">KD</a>
        <nav aria-label="Sections">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#publications">Publications</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeToggle />
      </header>

      <main id="main">
        <div className="hero" id="top">
          <h1 className="name">
            {profile.name}
            <span className="credential">, {profile.credential}</span>
          </h1>
          <p className="role">{profile.role}</p>
          <p className="lede">{profile.lede}</p>
          <p className="place">{profile.location}</p>
          <Strand />
        </div>

        <Section id="about" title="About">
          {about.map((p, i) => <p key={i} className="prose">{p}</p>)}
          <ul className="inline-links">
            {profile.links.map((l) => (
              <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
            ))}
          </ul>
        </Section>

        <Section id="work" title="Work">
          <Work />
        </Section>

        <Section id="publications" title="Publications">
          <Publications />
        </Section>

        <Section id="talks" title="Talks and patents">
          <div className="two-col">
            <div>
              <h3 className="sub">Selected talks</h3>
              <ul className="plain-list">
                {talks.map((t) => (
                  <li key={t.title + t.year}>
                    <span className="year">{t.year}</span>
                    <span>
                      {t.title}
                      <span className="muted">, {t.place}{t.invited ? ' (invited)' : ''}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="sub">Patent applications</h3>
              <ul className="plain-list">
                {patents.map((p) => (
                  <li key={p.title}>
                    <span>
                      {p.title}
                      <span className="muted">, {p.org}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="service" title="Teaching and advising">
          {service.map((s) => (
            <div key={s.title} className="entry-simple">
              <h3 className="entry-title">{s.title}</h3>
              <p className="muted small">{s.years}</p>
              <p className="prose">{s.text}</p>
            </div>
          ))}
        </Section>

        <Section id="education" title="Education">
          <ul className="plain-list">
            {education.map((e) => (
              <li key={e.degree}>
                <span className="year">{e.years.slice(-4)}</span>
                <span>
                  {e.degree}
                  <span className="muted">, {e.school}. {e.field}.</span>
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <Contact />
        </Section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </>
  );
}
