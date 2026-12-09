import './About.css';

export default function About() {
  return (
    <section id="sobre-mi" className="about">
      <div className="container about__grid">
        <div className="about__visual">
          <div className="about__illustration-card">
            {/* Puedes reemplazar este SVG con tu ilustración exportada desde Figma */}
            <svg viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="about__svg">
              <rect x="75" y="45" width="150" height="175" rx="14" transform="rotate(-6 75 45)" fill="#E3F2FD" stroke="#181824" strokeWidth="2.5" />
              <rect x="92" y="65" width="110" height="18" rx="6" transform="rotate(-6 92 65)" fill="#5B3DF5" />
              <rect x="96" y="98" width="95" height="10" rx="5" transform="rotate(-6 96 98)" fill="#90CAF9" />
              <rect x="99" y="118" width="115" height="10" rx="5" transform="rotate(-6 99 118)" fill="#90CAF9" />
              <rect x="102" y="138" width="80" height="10" rx="5" transform="rotate(-6 102 138)" fill="#B8E0D2" />
              <rect x="235" y="68" width="16" height="125" rx="8" transform="rotate(14 235 68)" fill="#B8E0D2" stroke="#181824" strokeWidth="2.5" />
            </svg>
          </div>
        </div>

        <div className="about__content">
          <span className="section-tag">03 / PERFIL</span>
          <h2 className="section-title">Sobre mí</h2>
          <p className="about__paragraph">
            Estudio Tecnología Superior en Desarrollo de Software en la Escuela Politécnica Nacional
            (Quito), con enfoque práctico en diseño de interfaces y en el desarrollo de soluciones de
            principio a fin con estructuras como MVC y DAO.
          </p>
          <p className="about__paragraph">
            Busco oportunidades para aportar en equipos de desarrollo web, backend o software a medida
            y seguir creciendo en arquitectura de software.
          </p>
        </div>
      </div>
    </section>
  );
}