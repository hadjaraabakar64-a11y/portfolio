
import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    "HTML5", "CSS3", "JavaScript", "React",
    "Python", "Django", "Git", "GitHub"
  ];

  const services = [
    {
      icon: "💻",
      title: "Développement Web",
      description: "Création de sites web modernes, rapides et adaptés à tous les écrans."
    },
    {
      icon: "⚙️",
      title: "Applications Web",
      description: "Développement d'applications web dynamiques et fonctionnelles."
    },
    {
      icon: "🎨",
      title: "Design Responsive",
      description: "Des interfaces élégantes, intuitives et agréables à utiliser."
    }
  ];

 
const projects = [
  {
    number: "01",
    title: "Forum d'étudiants (INSTA)",
    description: "Plateforme de discussion permettant aux étudiants de partager leurs idées, échanger et communiquer.",
    tech: "Django • HTML • CSS • JavaScript",
    link: ""
  },
  {
    number: "02",
    title: "Emploi du temps",
    description: "Application web destinée à organiser et consulter les emplois du temps.",
    tech: "React • Django • CSS",
    link: ""
  },
  {
    number: "03",
    title: "Suivi des enseignants",
    description: "Application web pour faciliter le suivi et la gestion des activités des enseignants.",
    tech: "Django • HTML • CSS • JavaScript",
    link: ""
  }
];


  return (
    <>
      <header className="header">
        <nav className="navbar container">
          <a href="#accueil" className="logo">
            HADJARA<span>.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Ouvrir le menu"
          >
            ☰
          </button>

          <ul className={menuOpen ? "nav-links active" : "nav-links"}>
            {["Accueil", "À propos", "Compétences", "Services", "Projets", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item === "À propos" ? "apropos" : item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="nav-button">Me contacter</a>
        </nav>
      </header>

      <main>
       
<section className="hero" id="accueil">
  <div className="container hero-content">

    <div className="hero-text">

      <span className="eyebrow">
        <span className="status-dot"></span>
        DÉVELOPPEUSE WEB FULL STACK
      </span>

      <h1>
        Bonjour, je suis
        <br />
        <span>Hadjara Abakar</span>
        <br />
        Bakhit.
      </h1>

      <h2>
        Je transforme vos idées en expériences web.
      </h2>

      <p>
        Je conçois et développe des sites web et applications
        modernes, performants et adaptés aux besoins de
        votre entreprise.
      </p>

      <div className="hero-buttons">
        <a href="#projets" className="btn btn-primary">
          Découvrir mes projets →
        </a>

        <a href="#contact" className="btn btn-outline">
          Discutons ensemble
        </a>
     <a
  href="/cv.html"
  target="_blank"
  rel="noopener noreferrer"
  className="btn btn-outline"
>
  Voir mon CV
</a>
      </div>

      <div className="hero-socials">
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
        <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
      </div>

    </div>
  </div>
</section>



<section className="about section" id="apropos">
  <div className="container">
    <div className="section-heading">
      <span>QUI SUIS-JE ?</span>
      <h2>À propos de moi</h2>
    </div>

    <div className="about-content">
      <p>
        Je suis <strong>Hadjara Abakar Bakhit</strong>, étudiante en
        Génie Informatique, niveau 3, et développeuse web Full Stack
        en formation.
      </p>

      <p>
        Passionnée par les nouvelles technologies, je conçois des
        sites web et des applications modernes avec React, Django,
        HTML, CSS et JavaScript.
      </p>

      <p>
        Mon ambition est de développer mes compétences, réaliser
        des projets innovants et collaborer avec des clients et
        des équipes à l'international.
      </p>
    </div>
  </div>
</section>

<section className="skills section" id="compétences">
  <div className="container">

    <div className="section-heading">
      <span>MON SAVOIR-FAIRE</span>
      <h2>Mes compétences techniques</h2>
      <p>
        Les technologies et outils que j'utilise pour concevoir
        des sites web et des applications modernes.
      </p>
    </div>

    <div className="skills-grid">

      <div className="skill-card">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
          alt="HTML5"
        />
        <h3>HTML5</h3>
        <p>Structure des pages web</p>
      </div>

      <div className="skill-card">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
          alt="CSS3"
        />
        <h3>CSS3</h3>
        <p>Design et mise en page</p>
      </div>

      <div className="skill-card">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
          alt="JavaScript"
        />
        <h3>JavaScript</h3>
        <p>Interactions et dynamisme</p>
      </div>

      <div className="skill-card">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
          alt="React"
        />
        <h3>React</h3>
        <p>Développement Front-End</p>
      </div>

      <div className="skill-card">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
          alt="Python"
        />
        <h3>Python</h3>
        <p>Programmation et logique</p>
      </div>

      <div className="skill-card">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg"
          alt="Django"
        />
        <h3>Django</h3>
        <p>Développement Back-End</p>
      </div>

      <div className="skill-card">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
          alt="Git"
        />
        <h3>Git</h3>
        <p>Gestion des versions</p>
      </div>

      <div className="skill-card">
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
          alt="GitHub"
        />
        <h3>GitHub</h3>
        <p>Hébergement de code</p>
      </div>

    </div>
  </div>
</section>


        <section className="services section" id="services">
          <div className="container">
            <div className="section-heading">
              <span>CE QUE JE PROPOSE</span>
              <h2>Mes services</h2>
              <p>Des solutions adaptées à vos ambitions.</p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact">En savoir plus →</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects section" id="projets">
          <div className="container">
            <div className="section-heading">
              <span>MON TRAVAIL</span>
              <h2>Quelques projets</h2>
              <p>Des exemples de réalisations et de projets à découvrir.</p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-preview">
                    <span>{project.number}</span>
                    <div className="project-symbol">{"</>"}</div>
                  </div>
                  <div className="project-info">
                    <small>{project.tech}</small>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer">
                        Voir le projet →
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>


     {/* LANGUES PARLÉES */}
<section className="languages section" id="langues">
  <div className="container">
    <div className="section-heading">
      <h2>Langues parlées</h2>
    </div>

    <div className="languages-list">
      <span>Français</span>
      <span>Anglais</span>
      <span>Arabe</span>
    </div>
  </div>
</section>   
<section className="contact section" id="contact">
  <div className="container contact-content">
    <span>UN PROJET EN TÊTE ?</span>

    <h2>
      Construisons quelque chose de formidable ensemble.
    </h2>

    <p>
      Vous avez une idée, un projet ou une opportunité de collaboration ?
      Je serais ravie d'en discuter avec vous.
    </p>

    <a
      href="mailto:hadjaraabakar64@gmail.com"
      className="btn btn-primary"
    >
      M'envoyer un email →
    </a>

    <p>
      Email : hadjaraabakar64@gmail.com
    </p>

    <p>
      Téléphone : +235 64 29 60 22
    </p>

    <a
      href="https://wa.me/23564296022"
      target="_blank"
      rel="noreferrer"
      className="btn btn-outline"
    >
      Me contacter sur WhatsApp
    </a>
  </div>
</section>

      </main>

      <footer className="footer">
        <div className="container footer-content">
          <a href="#accueil" className="logo">HADJARA<span>.</span></a>
          <p>© {new Date().getFullYear()} Hadjara Abakar Bakhit. Tous droits réservés.</p>
          <a href="#accueil">Retour en haut ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;
