import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Download,
  Mail,
} from 'lucide-react';

const disciplines = [
  {
    index: '01',
    title: 'Development',
    text: 'Gameplay systems, tools, architecture, and technical problem-solving across mobile, PC, and cross-platform projects.',
  },
  {
    index: '02',
    title: 'Design',
    text: 'Mechanics, player experience, rapid prototyping, and iteration grounded in playable results.',
  },
  {
    index: '03',
    title: 'Production',
    text: 'Clear priorities, practical roadmaps, and coordination from early concept through delivery.',
  },
];

const technologies = [
  'Unity',
  'Unreal Engine',
  'Godot',
  'Three.js',
  'PixiJS',
  'Phaser',
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="monogram" href="#top" aria-label="Back to top">
          DS<span>.</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <a href="mailto:dogukansoysal97@gmail.com" aria-label="Email Doğukan Soysal">
            <Mail aria-hidden="true" size={16} /> <span>Email</span>
          </a>
          <a
            href="https://www.linkedin.com/in/dogukansoysal/"
            target="_blank"
            rel="noreferrer"
            aria-label="Doğukan Soysal on LinkedIn"
          >
            <ArrowUpRight aria-hidden="true" size={16} /> <span>LinkedIn</span>
          </a>
          <a href="/Dogukan_Soysal_CV.pdf" download aria-label="Download résumé">
            <Download aria-hidden="true" size={16} /> <span>Résumé</span>
          </a>
          <a
            className="schedule-action"
            href="https://calendar.app.google/rQyUUNofjUJnopXa8"
            target="_blank"
            rel="noreferrer"
            aria-label="Schedule a call with Doğukan Soysal"
          >
            <CalendarDays aria-hidden="true" size={16} /> <span>Let&apos;s chat</span>
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> Development / design / production
          </p>
          <h1>
            Doğukan
            <br />
            Soysal<span className="accent">.</span>
          </h1>
          <p className="hero-title">Game Developer, Designer &amp; Producer</p>
          <p className="hero-intro">
            I create games and playable systems across mobile, PC, and
            cross-platform projects—combining engineering, design thinking, and
            practical production leadership.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              View selected work <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <a
              className="button button-quiet"
              href="/Dogukan_Soysal_CV.pdf"
              download
            >
              <Download aria-hidden="true" size={17} /> Download résumé
            </a>
          </div>
          <div className="hero-meta" aria-label="Professional information">
            <span>Based in İzmir, Türkiye</span>
            <span>Mobile · PC · Cross-platform</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            <img
              src="/dogukan-soysal.jpg"
              alt="Doğukan Soysal"
              width="2400"
              height="1600"
              fetchPriority="high"
            />
            <div className="portrait-wash" />
          </div>
          <p className="visual-caption">ENGINEERING × DESIGN × DIRECTION</p>
          <p className="visual-index">01 / 04</p>
        </div>
      </section>

      <section className="work section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> Selected work
            </p>
            <h2>
              Games worth
              <br />
              opening up.
            </h2>
          </div>
          <p>
            A focused selection of projects will live here—each one presented
            through the decisions, systems, and production work behind it.
          </p>
        </div>

        <div className="project-grid" aria-label="Reserved project case studies">
          {[1, 2, 3].map((project) => (
            <article className="project-slot" key={project}>
              <div className="project-placeholder" aria-hidden="true">
                <span className="corner corner-one" />
                <span className="corner corner-two" />
                <span className="project-cross">+</span>
              </div>
              <div className="project-slot-meta">
                <span>0{project}</span>
                <p>Case study reserved</p>
                <span>Project selection pending</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-portrait">
          <img
            src="/dogukan-soysal-profile.jpg"
            alt="Portrait of Doğukan Soysal"
            width="200"
            height="200"
            loading="lazy"
          />
          <span className="portrait-mark" aria-hidden="true">
            DS
          </span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">
            <span /> About
          </p>
          <h2>
            Three perspectives.
            <br />
            One playable outcome.
          </h2>
          <p className="about-lead">
            I work at the intersection of code, game design, and production.
          </p>
          <p>
            With a Computer Engineering background and professional experience
            leading game development, I move comfortably between hands-on
            implementation and the wider decisions that keep a project coherent.
            I care about responsive systems, readable design, and teams that can
            turn ambitious ideas into focused, shippable work.
          </p>
          <div className="about-links">
            <a
              href="https://www.linkedin.com/in/dogukansoysal/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a href="mailto:dogukansoysal97@gmail.com">
              Email <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="expertise section" id="expertise">
        <div className="section-kicker">
          <p className="eyebrow">
            <span /> Expertise
          </p>
          <p>From the first prototype to the final build.</p>
        </div>
        <div className="discipline-list">
          {disciplines.map((discipline) => (
            <article className="discipline" key={discipline.index}>
              <span>{discipline.index}</span>
              <h3>{discipline.title}</h3>
              <p>{discipline.text}</p>
            </article>
          ))}
        </div>
        <div className="tools-row">
          <p>Engines &amp; technologies</p>
          <div>
            {technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
            <span>And more</span>
          </div>
        </div>
      </section>

      <section className="credentials section">
        <div className="credential-block">
          <p className="eyebrow">
            <span /> Experience
          </p>
          <div className="credential-line">
            <div>
              <h3>Lead Game Developer</h3>
              <p>RoomGames</p>
            </div>
            <span>Game development leadership</span>
          </div>
        </div>
        <div className="credential-block">
          <p className="eyebrow">
            <span /> Education
          </p>
          <div className="credential-line">
            <div>
              <h3>Computer Engineering</h3>
              <p>Yaşar University</p>
            </div>
            <span>Engineering foundation</span>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-main">
          <p className="eyebrow">
            <span /> Start a conversation
          </p>
          <h2>Have a game in mind?</h2>
          <div className="footer-actions">
            <a
              className="footer-email"
              href="mailto:dogukansoysal97@gmail.com"
            >
              dogukansoysal97@gmail.com{' '}
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              className="footer-calendar"
              href="https://calendar.app.google/rQyUUNofjUJnopXa8"
              target="_blank"
              rel="noreferrer"
            >
              <CalendarDays aria-hidden="true" size={19} /> Schedule a quick call
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Doğukan Soysal © {new Date().getFullYear()}</p>
          <div>
            <a
              href="mailto:dogukansoysal97@gmail.com"
              aria-label="Email Doğukan Soysal"
            >
              <Mail aria-hidden="true" size={18} /> Email
            </a>
            <a
              href="https://www.linkedin.com/in/dogukansoysal/"
              target="_blank"
              rel="noreferrer"
            >
              <ArrowUpRight aria-hidden="true" size={18} /> LinkedIn
            </a>
            <a href="/Dogukan_Soysal_CV.pdf" download>
              <Download aria-hidden="true" size={18} /> Résumé
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
