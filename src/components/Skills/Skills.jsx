import './Skills.css';

const skillCards = [
  {
    title: 'Desarrollo web full stack',
    description:
      'Creación de interfaces responsivas, consumo y diseño de APIs REST y aplicaciones web modernas.',
  },
  {
    title: 'Backend y bases de datos',
    description:
      'Modelado relacional y documental, consultas SQL, lógica de negocio y aplicaciones de escritorio.',
  },
  {
    title: 'Datos y automatización',
    description:
      'Limpieza y procesamiento de datos, generación de KPIs, visualización y scripts de utilidad.',
  },
  {
    title: 'IoT, redes e infraestructura',
    description:
      'Prototipado de monitoreo con sensores, servidores locales en Linux, control de versiones y despliegue.',
  },
];

const technologies = [
  { name: 'HTML5'},
  { name: 'CSS3' },
  { name: 'JavaScript'},
  { name: 'React' },
  { name: 'Node.js'},
  { name: 'PostgreSQL'},
  { name: 'MongoDB' },
  { name: 'Java' },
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}