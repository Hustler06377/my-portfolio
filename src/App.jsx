
import './App.css'

function App() {
  const skills = [
    'React',
    'JavaScript',
    'Python',
    'Flask',
    'HTML5',
    'CSS3',
    'REST APIs',
    'SQL',
    'Git & GitHub'
  ]

  const projects = [
    {
      number: '01',
      name: 'Local Services Platform',
      type: 'Full-Stack Web Application',
      description:
        'A platform designed to connect customers with local service providers through a centralized service management system.',
      technologies: ['React', 'Python', 'Flask', 'SQL'],
      status: 'In Development'
    }
  ]

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">
          EF<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Journey</a>
          <a href="#contact" className="nav-contact">
            Contact Me ↗
          </a>
        </div>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot"></span>
              AVAILABLE FOR OPPORTUNITIES
            </p>

            <h1>
              Building digital
              <br />
              experiences with
              <br />
              <span>code & creativity.</span>
            </h1>

            <p className="hero-description">
              I'm Ephrem, an Information Technology graduate
              from Debre Berhan University and an aspiring
              software developer focused on building modern
              web applications using React, Python and Flask.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore my work ↗
              </a>

              <a href="#contact" className="secondary-btn">
                Get in touch
              </a>

              <a
                href="/Ephrem_Fasil_CV.pdf"
                className="secondary-btn"
                download="Ephrem_Fasil_CV.pdf"
                style={{
                  display: 'inline-flex',
                  visibility: 'visible',
                  opacity: 1,
                  position: 'relative',
                  zIndex: 10
                }}
              >
                Download CV ↓
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/Hustler06377"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <span>Based in Ethiopia</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="code-card">
              <div className="code-header">
                <div className="window-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>

                <span>developer.js</span>
              </div>

              <div className="code-content">
                <p>
                  <span className="purple">const</span> developer = {'{'}
                </p>

                <p className="indent">
                  name: <span className="green">'Ephrem'</span>,
                </p>

                <p className="indent">
                  role: <span className="green">'Web Developer'</span>,
                </p>

                <p className="indent">skills: [</p>

                <p className="indent2">
                  <span className="orange">'React'</span>,
                </p>

                <p className="indent2">
                  <span className="orange">'Python'</span>,
                </p>

                <p className="indent2">
                  <span className="orange">'Flask'</span>
                </p>

                <p className="indent">],</p>

                <p className="indent">
                  mindset: <span className="green">'Always learning'</span>
                </p>

                <p>{'}'}</p>
              </div>

              <div className="code-footer">
                <span>●</span> Turning ideas into applications
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about section" id="about">
          <p className="section-label">01 / ABOUT ME</p>

          <h2>More than just writing code.</h2>

          <p className="section-description">
            I am an Information Technology graduate from
            Debre Berhan University with practical experience
            in web development. I enjoy solving problems,
            learning new technologies and turning ideas into
            useful digital products.
          </p>

          <div className="about-stats">
            <div>
              <h3>IT</h3>
              <p>University Graduate</p>
            </div>

            <div>
              <h3>Web</h3>
              <p>Development Focus</p>
            </div>

            <div>
              <h3>∞</h3>
              <p>Learning Mindset</p>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="skills section" id="skills">
          <p className="section-label">02 / TECHNICAL SKILLS</p>

          <h2>Technologies I work with.</h2>

          <p className="section-description">
            Tools and technologies I use to develop web applications.
          </p>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                <span className="skill-icon">✦</span>
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="projects section" id="projects">
          <p className="section-label">03 / SELECTED WORK</p>

          <h2>Projects I've worked on.</h2>

          <p className="section-description">
            A selection of my development work and ongoing projects.
          </p>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number} / PROJECT</span>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <div className="project-symbol">⌘</div>

                <p className="project-type">{project.type}</p>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION & EXPERIENCE SECTION */}
        <section className="experience section" id="experience">
          <p className="section-label">04 / MY JOURNEY</p>

          <h2>Education & Experience.</h2>

          <p className="section-description">
            My academic background and practical experience
            have helped shape my journey in technology.
          </p>

          <div className="experience-card">
            <div>
              <p className="project-type">EDUCATION</p>

              <h3>Debre Berhan University</h3>

              <p>Bachelor's Degree in Information Technology</p>

              <p>Graduate</p>
            </div>

            <span className="experience-tag">
              Academic Background
            </span>
          </div>

          <div className="experience-card">
            <div>
              <p className="project-type">IT SOLUTIONS</p>

              <h3>Eagle I Consultancy & Tech PLC</h3>

              <p>Web Development Experience</p>

              <p>
                Frontend Development, API Development,
                Testing and Documentation.
              </p>
            </div>

            <span className="experience-tag">
              Professional Experience
            </span>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact section" id="contact">
          <p className="section-label">05 / GET IN TOUCH</p>

          <h2>Let's build something together.</h2>

          <p className="section-description">
            Interested in working together? Have an opportunity
            or a project in mind? Feel free to reach out.
            I'd love to hear from you.
          </p>

          <div className="contact-options">
            <a
              href="mailto:efremmmm08@gmail.com"
              className="primary-btn"
            >
              Email Me ↗
            </a>

            <a
              href="https://wa.me/251948901780"
              target="_blank"
              rel="noreferrer"
              className="secondary-btn"
            >
              WhatsApp Me ↗
            </a>

            <a
              href="https://github.com/Hustler06377"
              target="_blank"
              rel="noreferrer"
              className="secondary-btn"
            >
              GitHub ↗
            </a>
          </div>

          <p className="contact-email">
            <a href="mailto:efremmmm08@gmail.com">
              efremmmm08@gmail.com
            </a>
          </p>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <a href="#home" className="logo">
          EF<span>.</span>
        </a>

        <p>Designed & built by Ephrem. © 2026</p>

        <a
          href="https://github.com/Hustler06377"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
      </footer>
    </div>
  )
}

export default App
