import './App.css';

const PROJECTS = [
  {
    title: 'Ajali! — Incident Reporting System',
    role: 'Co-Developer • Full-Stack Group Project',
    description:
      'A full-stack civic incident reporting platform enabling citizens to log real-time emergencies, track resolution statuses, and interact with responsive dashboards.',
    tech: ['React', 'Python', 'Flask', 'REST API', 'Git'],
    liveUrl: 'https://ajali-azure.vercel.app/',
    githubUrl: 'https://github.com/tobijaotieno-hue/Ajali',
  },
  {
    title: 'Accentra — Property Management Platform',
    role: 'Frontend Engineer • Group Project',
    description:
      'A modern landlord-tenant web application streamlining property management, tenant communications, and intuitive multi-view user workflows.',
    tech: ['React', 'JavaScript (ES6+)', 'CSS3', 'State Management'],
    liveUrl: 'https://accentra-sigma.vercel.app/',
    githubUrl: 'https://github.com/Mkikii/Accentra',
  },
  {
    title: 'FitLog — CLI Fitness & Challenge Tracker',
    role: 'Sole Developer • Backend & Database Architecture',
    description:
      'A persistent Python command-line application allowing users to register, create custom fitness challenges, and track daily progress with relational database integrity.',
    tech: ['Python 3', 'SQLAlchemy ORM', 'SQLite', 'Alembic', 'Pipenv'],
    liveUrl: null,
    githubUrl: 'https://github.com/ashleymararo/FitLog',
  },
  {
    title: 'The Custom Faerie — Crochet Pattern Planner',
    role: 'Sole Developer • Interactive Frontend',
    description:
      'An interactive, grid-based textile design studio built for crafters to visually plot, customize, and plan intricate crochet patterns directly in the browser.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'DOM Manipulation'],
    liveUrl: 'https://the-custom-faerie.vercel.app/',
    githubUrl: 'https://github.com/ashleymararo/The-Custom-Faerie',
  },
];

const SKILLS = [
  'Python',
  'JavaScript (ES6+)',
  'React',
  'SQL & SQLite',
  'SQLAlchemy ORM',
  'Flask',
  'HTML5 & CSS3',
  'RESTful APIs',
  'Git & GitHub',
  'Alembic Migrations',
];

export default function App() {
  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <span className="logo">AM.</span>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <p className="badge">Open to Remote Software Engineering Roles</p>
        <h1>Hi, I&apos;m Ashley Mararo.</h1>
        <h2>Full-Stack Software Engineer</h2>
        <p className="bio">
          I build clean, responsive web interfaces with React and reliable,
          data-driven backends with Python and SQL. Passionate about shipping
          practical software and collaborating across distributed teams.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn primary">
            View My Work
          </a>
          <a
            href="https://github.com/ashleymararo"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            GitHub Profile
          </a>
        </div>
      </header>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h3 className="section-title">Featured Projects</h3>
        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <article key={index} className="project-card">
              <div className="card-header">
                <h4>{project.title}</h4>
                <span className="role-tag">{project.role}</span>
              </div>
              <p className="project-desc">{project.description}</p>
              <div className="tech-tags">
                {project.tech.map((item, i) => (
                  <span key={i} className="tech-pill">
                    {item}
                  </span>
                ))}
              </div>
              <div className="card-links">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-btn live"
                  >
                    Live Demo ↗
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn code"
                >
                  {project.liveUrl ? 'GitHub Repo' : 'GitHub & Video Demo ↗'}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h3 className="section-title">Technical Stack</h3>
        <div className="skills-wrapper">
          {SKILLS.map((skill, index) => (
            <span key={index} className="skill-chip">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="footer">
        <h3>Let&apos;s Work Together</h3>
        <p>
          Currently seeking remote Junior Full-Stack, Frontend, or Python
          Backend opportunities.
        </p>
        <div className="footer-links">
          <a href="ashleymararo222@gmail.com">Email Me</a>
          <a
            href="https://www.linkedin.com/in/ashley-mararo-2113b02b3?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/ashleymararo"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Ashley Mararo</p>
      </footer>
    </div>
  );
}
