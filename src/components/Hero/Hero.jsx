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
            Estudio Desarrollo de Software en la EPN y construyo aplicaciones web y sistemas con bases de datos.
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

        <div className="hero__visual">
          <div className="hero__card-illustration">
            {/* Reemplaza este SVG por tu ilustración exportada desde Figma */}
            <svg viewBox="0 0 360 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero__svg">
              <rect x="28" y="24" width="304" height="232" rx="20" fill="#FFFFFF" stroke="#181824" strokeWidth="2.5" />
              <rect x="64" y="48" width="160" height="184" rx="14" fill="#5B3DF5" />
              <circle cx="144" cy="112" r="24" fill="#B8E0D2" />
              <path d="M104 232V186C104 163.909 121.909 146 144 146C166.091 146 184 163.909 184 186V232H104Z" fill="#231942" />
              <rect x="242" y="96" width="68" height="8" rx="4" fill="#231942" />
              <rect x="242" y="114" width="52" height="8" rx="4" fill="#5B3DF5" />
              <rect x="242" y="132" width="60" height="8" rx="4" fill="#9FA2B4" />
              <path d="M300 32L305 45L318 50L305 55L300 68L295 55L282 50L295 45L300 32Z" fill="#5B3DF5" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}