import './Skills.css';

const skillCards = [
  {
    icon: '◫',
    title: 'Desarrollo web full stack',
    description:
      'Creación de interfaces responsivas, consumo y diseño de APIs REST y aplicaciones web modernas.',
  },
  {
    icon: '⛁',
    title: 'Backend y bases de datos',
    description:
      'Modelado relacional y documental, consultas SQL, lógica de negocio y aplicaciones de escritorio.',
  },
  {
    icon: '📊',
    title: 'Datos y automatización',
    description:
      'Limpieza y procesamiento de datos, generación de KPIs, visualización y scripts de utilidad.',
  },
  {
    icon: '📡',
    title: 'IoT, redes e infraestructura',
    description:
      'Prototipado de monitoreo con sensores, servidores locales en Linux, control de versiones y despliegue.',
  },
];

const technologies = [
  { name: 'HTML5', color: '#E34F26', short: 'HTML' },
  { name: 'CSS3', color: '#1572B6', short: 'CSS' },
  { name: 'JavaScript', color: '#F7DF1E', textDark: true, short: 'JS' },
  { name: 'React', color: '#61DAFB', textDark: true, short: 'React' },
  { name: 'Node.js', color: '#339933', short: 'Node' },
  { name: 'PostgreSQL', color: '#336791', short: 'SQL' },
  { name: 'MongoDB', color: '#47A248', short: 'Mongo' },
  { name: 'Java', color: '#ED8B00', short: 'Java' },
  { name: 'Python', color: '#3776AB', short: 'Py' },
];

export default function Skills() {
  return (
    <section id="habilidades" className="skills">
      <div className="container">
        <span className="section-tag">02 / HABILIDADES</span>
        <h2 className="section-title">Lo que sé hacer</h2>

        <div className="skills__grid">
          {skillCards.map((card, index) => (
            <div key={index} className="skill-card">
              <div className="skill-card__icon">{card.icon}</div>
              <h3 className="skill-card__title">{card.title}</h3>
              <p className="skill-card__description">{card.description}</p>
            </div>
          ))}
        </div>

        <div className="tech-strip">
          <h3 className="tech-strip__title">Tecnologías</h3>
          <div className="tech-strip__box">
            {technologies.map((tech, index) => (
              <div key={index} className="tech-item" title={tech.name}>
                <span
                  className="tech-item__badge"
                  style={{
                    backgroundColor: tech.color,
                    color: tech.textDark ? '#181824' : '#ffffff',
                  }}
                >
                  {tech.short}
                </span>
                <span className="tech-item__label">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}