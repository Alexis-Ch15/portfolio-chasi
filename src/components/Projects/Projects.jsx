import './Projects.css';

const projectsData = [
  {
    tag: '01 · APLICACIÓN WEB',
    title: 'Cotizador de desarrollo web',
    description:
      'Del prototipo en Figma a una arquitectura full stack para estimar costos y alcances de proyectos web.',
    stack: 'Figma · MERN',
    previewBg: '#d8d2ff',
    image: null, // Reemplaza con import cotizadorImg from '../../assets/cotizador.png'
    repoUrl: 'https://github.com/AndersonEstrada-cisco/Licoreria-App',
  },
  {
    tag: '02 · APLICACIÓN DE ESCRITORIO',
    title: 'Dashboard DonLiquox',
    description:
      'Sistema para controlar inventario, ventas y reportes, con persistencia relacional y arquitectura MVC con DAO.',
    stack: 'MVC · DAO · Base de datos relacional',
    previewBg: '#e2e6f3',
    image: null, // Reemplaza con import donLiquoxImg from '../../assets/donliquox.png'
    repoUrl: 'https://github.com/Alexis-Ch15',
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="projects">
      <div className="container">
        <span className="section-tag">01 / PORTAFOLIO</span>
        <h2 className="section-title">Proyectos destacados</h2>
        <p className="section-subtitle">
          Dos proyectos que muestran cómo aplico el diseño y la arquitectura de software.
        </p>

        <div className="projects__grid">
          {projectsData.map((project, index) => (
            <article key={index} className="project-card">
              <div
                className="project-card__media"
                style={{ backgroundColor: project.previewBg }}
              >
                {project.image ? (
                  <img src={project.image} alt={project.title} />
                ) : (
                  <div className="project-card__placeholder">
                    <span>Vista previa: {project.title}</span>
                  </div>
                )}
              </div>

              <div className="project-card__body">
                <span className="project-card__tag">{project.tag}</span>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>
                <div className="project-card__footer">
                  <span className="project-card__stack">{project.stack}</span>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-card__link"
                  >
                    Ver código →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}