import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar__content">
        <a href="#inicio" className="navbar__brand">
          <span className="navbar__logo-badge">A</span>
          <span className="navbar__logo-text">Alexis</span>
        </a>

        <button
          className="navbar__toggle"
          aria-label="Abrir menú"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={`navbar__nav ${menuOpen ? 'is-open' : ''}`}>
          <a href="#proyectos" onClick={() => setMenuOpen(false)}>Proyectos</a>
          <a href="#habilidades" onClick={() => setMenuOpen(false)}>Habilidades</a>
          <a href="#sobre-mi" onClick={() => setMenuOpen(false)}>Sobre mí</a>
          <a href="#contacto" className="navbar__cta-mobile" onClick={() => setMenuOpen(false)}>
            Contacto
          </a>
        </nav>

        <a href="#contacto" className="navbar__cta">
          Contacto
        </a>
      </div>
    </header>
  );
}