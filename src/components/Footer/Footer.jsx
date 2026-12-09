import { useState } from 'react';
import './Footer.css';

export default function Footer() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    mensaje: '',
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    setFormData({ nombre: '', correo: '', mensaje: '' });
  };

  return (
    <>
      <section id="contacto" className="contact-section">
        <div className="container contact-section__grid">
          <div className="contact-section__info">
            <span className="contact-section__tag">04 / CONTACTO</span>
            <h2 className="contact-section__title">
              Hablemos de tu próximo proyecto
            </h2>
            <p className="contact-section__description">
              Si tienes una propuesta de colaboración o una oportunidad de desarrollo, cuéntame en qué estás trabajando.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__row">
              <div className="contact-form__group">
                <label htmlFor="nombre">Nombre</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="contact-form__group">
                <label htmlFor="correo">Correo electrónico</label>
                <input
                  type="email"
                  id="correo"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  placeholder="tucorreo@ejemplo.com"
                  required
                />
              </div>
            </div>

            <div className="contact-form__group">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows="4"
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="Cuéntame sobre el proyecto..."
                required
              />
            </div>

            <button type="submit" className="btn btn--primary contact-form__submit">
              Enviar mensaje
            </button>

            {enviado && (
              <p className="contact-form__feedback">
                ¡Mensaje enviado! Te responderé pronto.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__content">
          <span className="footer__brand">Alexis · Portafolio</span>
          <span className="footer__copy">Quito, Ecuador · 2026</span>
        </div>
      </footer>
    </>
  );
}