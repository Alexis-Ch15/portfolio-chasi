import './Hero.css';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__info">
          <span className="section-tag">HOLA, SOY ALEXIS</span>
          <h1 className="hero__title">
            Desarrollador de software <span>full stack</span>
          </h1>
          <p className="hero__description">
            Estudio Desarrollo de Software en la EPN y desarrollo aplicaciones web y sistemas con bases de datos.
          </p>
          <div className="hero__actions">
            <a href="#proyectos" className="btn btn--primary">
              Ver proyectos
            </a>
            <a href="#contacto" className="btn btn--outline">
              Contáctame
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}