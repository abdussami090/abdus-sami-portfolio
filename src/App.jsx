import React, { useState } from 'react';

const GITHUB = 'https://github.com/abdussami090';
const LINKEDIN = 'https://www.linkedin.com/in/abdus-sami-bijapure-9260b8324/';
const EMAIL = 'abdussamibijapure@gmail.com';
const LINKEDIN_CERTS = `${LINKEDIN}details/certifications/`;
const RESUME = '/Abdus_Sami_Bijapure_Resume.pdf';

const projects = [
  {
    name: 'Study Notes Generator', type: 'Python / Web', status: 'Built',
    tech: ['Flask', 'Python', 'JavaScript', 'CSS'], theme: 'mint', icon: '◈',
    desc: 'Built a Flask text processor to extract summaries, keywords and five fill-in-the-blank questions from pasted or uploaded material. Added copy/download controls and theme switching.',
    outcome: 'Text parsing · API endpoints · responsive UI',
    url: 'https://github.com/abdussami090/Study-Notes-Generator', privateRepo: true,
  },
  {
    name: 'PlacementPilot', type: 'Full Stack', status: 'In development',
    tech: ['React', 'FastAPI', 'SQLAlchemy', 'SQL'], theme: 'sky', icon: '⌘',
    desc: 'Building React and FastAPI workflows for student profiles, placement drives, eligibility checks and application tracking.',
    outcome: 'Role-based workflows · REST APIs · relational data',
    url: 'https://github.com/abdussami090/PlacementPilot-',
  },
  {
    name: 'Smart Complaint Tracker', type: 'Java / Desktop', status: 'Team project',
    tech: ['Java', 'Swing', 'Spring', 'MySQL'], theme: 'orange', icon: '▤',
    desc: 'Co-developed an academic Java desktop application with citizen/admin workflows, BCrypt authentication and service-layer role checks.',
    outcome: 'Layered architecture · authentication · persistence',
    url: 'https://github.com/abdussami090/Smart-Complaint-Tracker', privateRepo: true,
  },
  {
    name: 'Emotion-Based Quote Recommender', type: 'Python / Data', status: 'Built',
    tech: ['Python', 'JSON', 'Matplotlib'], theme: 'purple', icon: '✺',
    desc: 'Implemented quote selection for five emotions, stored mood history in JSON, and graphed weekly patterns using Matplotlib.',
    outcome: 'Python logic · data persistence · visualization',
    url: 'https://github.com/abdussami090/Emotion-Based_Quote_Recommendation_System',
  },
];

const credentials = [
  { name: 'OCI 2025 Certified AI Foundations Associate', org: 'Oracle University', date: 'Oct 2025', type: 'Certification', important: true },
  { name: '5-Day AI Agents Intensive Course', org: 'Google / Kaggle', date: 'Dec 2025', type: 'Course badge', important: true },
  { name: 'Software Engineering Job Simulation', org: 'J.P. Morgan / Forage', date: 'Dec 2025', type: 'Simulation', important: true },
  { name: 'Programming in C', org: 'Infosys Springboard', date: 'May 2025', type: 'Course' },
  { name: 'Effective Time Management', org: 'Infosys Springboard', date: 'Apr 2025', type: 'Course' },
  { name: 'CyberSecurity 101: AI vs CyberCrime', org: 'Pregrad', date: 'Feb 2025', type: 'Webinar' },
];

const participation = [
  { year: '2026', title: 'Cool Code', sub: "WITchar '26 · National-level technical symposium", tag: 'Coding event' },
  { year: '2025', title: 'Idea Presentation & Project Competition', sub: "WITchar '25 · Walchand Institute of Technology", tag: 'Participation' },
  { year: '2025', title: 'Plastoleum — Science Exhibition', sub: 'Team presentation on plastic pyrolysis and plastic-to-fuel concepts', tag: 'Science exhibition' },
];

function ExternalLink({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<span className="external-icon" aria-hidden="true">↗</span></a>;
}

function App() {
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState(false);
  const [theme, setTheme] = useState('dark');
  const shownProjects = filter === 'All' ? projects : projects.filter(p => p.type.includes(filter));

  return (
    <div className={`app ${theme}`}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label="Abdus Sami, back to home"><span className="brand-glyph">A<span>.</span></span> ABDUS SAMI</a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#about">About</a><a href="#journey">Journey</a><a href="#contact">Contact</a>
        </nav>
        <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title="Switch theme">
          {theme === 'dark' ? '☼' : '☾'}
        </button>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero page-width" id="home">
          <div className="hero-copy">
            <span className="eyebrow"><span className="dot" /> OPEN TO INTERNSHIPS</span>
            <h1>Building things<br />that <em>make sense.</em></h1>
            <p>I'm <strong>Abdus Sami Bijapure</strong> — a B.Tech Computer Science student exploring Python, web development, and intelligent software.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="btn btn-outline" href={RESUME} download>Download resume <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-mini"><span>WIT Solapur, India</span><span className="bullet">•</span><span>Computer Science '28</span><span className="bullet">•</span><span>Python + Web</span></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="hero-monogram">A<span>/</span>S</div>
            <div className="float-label label-a"><span className="float-dot"/>PYTHON.DEV</div>
            <div className="float-label label-b">&lt;web /&gt;</div>
            <div className="float-label label-c">{`{ build: true }`}</div>
          </div>
        </section>

        <div className="stats-wrap"><div className="page-width stat-row">
          <div><strong>9.17<span>/10</span></strong><small>Academic CGPA</small></div>
          <div><strong>2028</strong><small>Expected graduation</small></div>
          <div><strong>{String(projects.length).padStart(2, '0')}</strong><small>Projects showcased</small></div>
          <div><strong>91.78<span>%ile</span></strong><small>MHT-CET PCM</small></div>
        </div></div>

        <section className="section page-width" id="work">
          <div className="section-heading"><div><span className="section-kicker">01 / PROOF OF WORK</span><h2>Selected <em>projects.</em></h2></div><p>Real builds, honest progress, and what I learned along the way.</p></div>
          <div className="filter-tabs" role="group" aria-label="Filter projects">
            {['All', 'Python', 'Full Stack', 'Java'].map(option => <button className={filter === option ? 'active' : ''} key={option} onClick={() => setFilter(option)} aria-pressed={filter === option}>{option}</button>)}
          </div>
          <div className="projects-grid">
            {shownProjects.map((p, index) => <article className={`project-card ${p.theme}`} key={p.name}>
              <div className="project-top"><span className="project-index">PROJECT / {String(index + 1).padStart(2, '0')}</span><span className="project-status">{p.status}</span></div>
              <div className="project-visual"><span>{p.icon}</span><div className="visual-grid"/></div>
              <div className="project-body"><div className="project-kind">{p.type}</div><h3>{p.url ? <ExternalLink href={p.url} className="project-name-link">{p.name}</ExternalLink> : p.name}</h3><p>{p.desc}</p><div className="tech-list">{p.tech.map(t => <span key={t}>{t}</span>)}</div><div className="project-footer"><span>{p.outcome}</span>{p.url && <ExternalLink href={p.url} className="source-link">{p.privateRepo ? 'GitHub Repository (access required)' : 'GitHub Repository'}</ExternalLink>}</div></div>
            </article>)}
          </div>
          <p className="work-note">All projects link to GitHub. Study Notes Generator and Smart Complaint Tracker currently require repository access.</p>
        </section>

        <section className="about-band" id="about"><div className="page-width about-grid">
          <div><span className="section-kicker">02 / THE HUMAN BEHIND THE CODE</span><h2>Curious by<br /><em>default.</em></h2><div className="about-stamp">LEARN → BUILD → IMPROVE</div></div>
          <div className="about-content"><p className="lead">I'm a third-year Computer Science undergraduate at Walchand Institute of Technology, Solapur.</p><p>I have built a Flask notes application and a Python quote recommender, collaborated on a Java desktop project, and am developing a React/FastAPI placement portal. I want an internship where I can contribute to product code and learn through reviews and testing.</p><p>Technical competitions and a science exhibition have given me experience working in teams and presenting what we build.</p><div className="skill-groups"><div><h4>FRONTEND & LANGUAGES</h4><p>HTML · CSS · JavaScript · React · Python · Java · C</p></div><div><h4>BACKEND & TOOLS</h4><p>Flask · FastAPI · Spring · Hibernate · MySQL · Git</p></div></div></div>
        </div></section>

        <section className="section page-width" id="journey">
          <div className="section-heading"><div><span className="section-kicker">03 / MORE THAN A REPO</span><h2>Learning in <em>public.</em></h2></div><p>Credentials and hands-on participation that shaped my journey.</p></div>
          <div className="journey-grid"><div className="journey-column"><div className="column-title"><h3>Certifications & learning</h3><span>{credentials.length} records</span></div>
            {(expanded ? credentials : credentials.filter(c => c.important)).map(c => <div className="credential" key={c.name}><div className="credential-symbol">✦</div><div><h4><ExternalLink href={LINKEDIN_CERTS} className="credential-link">{c.name}</ExternalLink></h4><p>{c.org} <span>· {c.date}</span></p></div><span className="credential-type">{c.type}</span></div>)}
            <button className="text-control" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{expanded ? 'Show fewer credentials −' : `View all ${credentials.length} credentials +`}</button>
          </div><div className="journey-column"><div className="column-title"><h3>Events & participation</h3><span>Hands-on learning</span></div>
            {participation.map(p => <div className="event-row" key={p.title}><span className="event-year">{p.year}</span><div><h4>{p.title}</h4><p>{p.sub}</p><small>{p.tag}</small></div></div>)}
          </div></div>
          <div className="education-panel"><div><span className="section-kicker">ACADEMIC JOURNEY</span><h3>A strong foundation.<br/><em>An evolving craft.</em></h3></div><div className="education-stats"><div><strong>9.17</strong><span>Current CGPA / 10</span></div><div><strong>90.40%</strong><span>Class 10</span></div><div><strong>69.67%</strong><span>Class 12</span></div><div><strong>91.78</strong><span>MHT-CET percentile</span></div></div></div>
        </section>

        <section className="contact-band" id="contact"><div className="page-width contact-content"><span className="section-kicker">04 / WHAT'S NEXT</span><h2>Let's build<br /><em>something useful.</em></h2><p>I'm looking for an internship where I can contribute, learn from experienced developers, and improve with real-world engineering challenges.</p><p>Contact: <a href={`mailto:${EMAIL}`} className="contact-email">{EMAIL}</a></p><div className="contact-actions"><a href={`mailto:${EMAIL}`} className="btn btn-light">Email me</a><ExternalLink href={LINKEDIN} className="btn btn-light-outline">Connect on LinkedIn</ExternalLink><ExternalLink href={GITHUB} className="btn btn-light-outline">GitHub</ExternalLink><a className="btn btn-light-outline" href={RESUME} download>Get resume ↓</a></div></div></section>
      </main>
      <footer className="site-footer"><div className="page-width footer-inner"><span>© {new Date().getFullYear()} Abdus Sami Bijapure</span><span>Designed and built to keep learning.</span><a href="#home">Back to top ↑</a></div></footer>
    </div>
  );
}

export default App;
