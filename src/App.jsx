import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const moveCursor = (event) => {
      setCursor({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  const navigation = [
    { label: "Accueil", href: "#accueil", icon: "⌂" },
    { label: "Profil", href: "#profil", icon: "♟" },
    { label: "Compétences", href: "#competences", icon: "⚙" },
    { label: "Projets", href: "#projets", icon: "▣" },
    { label: "Formation", href: "#formation", icon: "◆" },
    { label: "Contact", href: "#contact", icon: "✉" }
  ];

  const skills = [
    { name: "HTML5", group: "Développement web", icon: "🌐" },
    { name: "CSS3", group: "Développement web", icon: "🎨" },
    { name: "JavaScript", group: "Développement web", icon: "✨" },
    { name: "React", group: "Développement web", icon: "⚛️" },
    { name: "Python", group: "Programmation", icon: "🐍" },
    { name: "Django", group: "Développement web", icon: "🎯" },
    { name: "Git", group: "Outils", icon: "🔀" },
    { name: "GitHub", group: "Outils", icon: "💻" }
  ];

  const projects = [
    {
      number: "01",
      title: "Forum d’étudiants (INSTA)",
      description: "Une plateforme permettant aux étudiants de partager leurs idées, échanger des informations et communiquer.",
      technologies: "Django · HTML · CSS · JavaScript",
      symbol: "💬"
    },
    {
      number: "02",
      title: "Emploi du temps",
      description: "Une application web pour organiser et consulter facilement les emplois du temps.",
      technologies: "React · Django · CSS",
      symbol: "📅"
    },
    {
      number: "03",
      title: "Suivi des enseignants",
      description: "Une application web destinée à faciliter le suivi et la gestion des activités des enseignants.",
      technologies: "Django · HTML · CSS · JavaScript",
      symbol: "👩‍🏫"
    }
  ];

  return (
    <>
      <div
        className="cursor-glow"
        style={{ left: `${cursor.x}px`, top: `${cursor.y}px` }}
        aria-hidden="true"
      />
      <header className="site-header">
        <nav className="navbar">
          <a className="brand-photo" href="#accueil" aria-label="Accueil">
            <img src="/portfolio/images/hadjara.jpg" alt="Portrait de Hadjara" />
          </a>

          <span className="nav-indicator" aria-hidden="true">•</span>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Ouvrir le menu"
          >
            ☰
          </button>

          <ul className={menuOpen ? "nav-links open" : "nav-links"}>
            {navigation.map((item, index) => (
              <li key={item.label}>
                <a
                  className={index === 0 ? "active" : ""}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        

        <section className="hero" id="accueil">
          <div className="hero-glow hero-glow-one"></div>
          <div className="hero-glow hero-glow-two"></div>

          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-kicker">Portfolio professionnel</p>
              <h1>
                HADJARA ABAKAR <span>BAKHIT</span>
              </h1>
              <div className="hero-underline"></div>
              <h2>Étudiante en génie informatique</h2>
              <p className="hero-description">
                Étudiante en troisième année de génie informatique et développeuse
                web Full Stack en formation. Je conçois des sites web et des
                applications modernes avec passion et curiosité.
              </p>

              <div className="hero-actions">
                <a className="hero-button hero-button-projects" href="#projets">
                  ↗ &nbsp; Découvrir mes projets
                </a>
                <a className="hero-button hero-button-download" href="/cv.html" target="_blank" rel="noreferrer">
                  ↓ &nbsp; Voir mon CV
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="orbit orbit-large"></div>
              <div className="orbit orbit-medium"></div>
              <div className="orbit orbit-small"></div>
              <div className="portrait-halo">
                <img src="/portfolio/images/hadjara.jpg" alt="Portrait de Hadjara Abakar Bakhit" />
              </div>
              <div className="floating-tech tech-python">🐍</div>
              <div className="floating-tech tech-code">{"</>"}</div>
              <div className="floating-tech tech-chart">📈</div>
              <div className="floating-tech tech-react">⚛</div>
              <a className="floating-whatsapp" href="https://wa.me/23564296022" target="_blank" rel="noreferrer" aria-label="WhatsApp">☎</a>
            </div>
          </div>
        </section>

        <section className="section profile-section" id="profil">
          <div className="section-heading">
            <span>À PROPOS DE MOI</span>
            <h2>Mon profil</h2>
            <p>Découvrez mon parcours, mon domaine d’étude et mes objectifs.</p>
          </div>

          <div className="profile-layout">
            <div className="profile-intro">
              <h3>Bonjour, je suis <span>Hadjara Abakar Bakhit</span>.</h3>
              <p>
                Je suis étudiante en génie informatique, niveau 3, à l’Institut
                National Supérieur des Sciences et Techniques d’Abéché (INSTA).
                Passionnée par le développement web, j’aime apprendre, concevoir
                et réaliser des solutions numériques utiles.
              </p>
              <p>
                Mon objectif est de renforcer mes compétences techniques,
                construire des projets de qualité et collaborer avec des clients
                et des équipes au-delà de mon environnement local.
              </p>
            </div>

            <div className="profile-facts">
              <article className="fact-card">
                <span className="fact-icon">🏛️</span>
                <small>ÉTABLISSEMENT</small>
                <h3>INSTA</h3>
                <p>Institut National Supérieur des Sciences et Techniques d’Abéché</p>
              </article>
              <article className="fact-card">
                <span className="fact-icon">💻</span>
                <small>DOMAINE</small>
                <h3>Génie informatique</h3>
                <p>Développement web et programmation</p>
              </article>
              <article className="fact-card">
                <span className="fact-icon">🎓</span>
                <small>NIVEAU</small>
                <h3>Troisième année</h3>
                <p>Étudiante en cours de formation</p>
              </article>
              <article className="fact-card">
                <span className="fact-icon">🚀</span>
                <small>OBJECTIF</small>
                <h3>Développeuse Full Stack</h3>
                <p>Créer des solutions web modernes et accessibles</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="competences">
          <div className="section-heading">
            <span>MES OUTILS</span>
            <h2>Compétences techniques</h2>
            <p>Les technologies et outils que j’utilise dans mes projets.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <article className="skill-card" key={skill.name}>
                <span className="skill-icon">{skill.icon}</span>
                <h3>{skill.name}</h3>
                <p>{skill.group}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projets">
          <div className="section-heading">
            <span>MES RÉALISATIONS</span>
            <h2>Projets</h2>
            <p>Quelques projets réalisés ou développés dans le cadre de ma formation.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-cover">
                  <span className="project-number">{project.number}</span>
                  <span className="project-symbol">{project.symbol}</span>
                </div>
                <div className="project-content">
                  <small>{project.technologies}</small>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section education-section" id="formation">
          <div className="section-heading">
            <span>MON PARCOURS</span>
            <h2>Formation</h2>
          </div>
          <div className="education-card">
            <div className="education-mark">🎓</div>
            <div>
              <span>EN COURS</span>
              <h3>Génie informatique — Niveau 3</h3>
              <p>Institut National Supérieur des Sciences et Techniques d’Abéché (INSTA)</p>
            </div>
          </div>
        </section>

        <section className="languages-strip">
          <div className="section-heading">
            <span>COMMUNICATION</span>
            <h2>Langues parlées</h2>
          </div>
          <div className="language-list">
            <span>Français</span>
            <span>Anglais</span>
            <span>Arabe</span>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <span>ENTRONS EN CONTACT</span>
            <h2>Parlons de votre projet</h2>
            <p>Je serais ravie d’échanger avec vous au sujet d’une collaboration ou d’une opportunité.</p>
          </div>
          <div className="contact-cards">
            <a href="mailto:hadjaraabakar64@gmail.com" className="contact-card">
              <span>✉</span>
              <small>EMAIL</small>
              <strong>hadjaraabakar64@gmail.com</strong>
            </a>
            <a href="tel:+23564296022" className="contact-card">
              <span>☎</span>
              <small>TÉLÉPHONE</small>
              <strong>+235 64 29 60 22</strong>
            </a>
            <a href="https://wa.me/23564296022" target="_blank" rel="noreferrer" className="contact-card">
              <span>◉</span>
              <small>WHATSAPP</small>
              <strong>Me contacter directement</strong>
            </a>
            <a href="https://github.com/hadjaraabakar64-a11y" target="_blank" rel="noreferrer" className="contact-card">
              <span>⌘</span>
              <small>GITHUB</small>
              <strong>Voir mon profil GitHub</strong>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-brand" href="#accueil">HADJARA<span>.</span></a>
        <p>© {new Date().getFullYear()} Hadjara Abakar Bakhit — Tous droits réservés.</p>
        <a href="#accueil">Retour en haut ↑</a>
      </footer>
    </>
  );
}

export default App;
