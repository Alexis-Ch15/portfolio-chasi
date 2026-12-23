import "./Form.css";

const Formulario = () => {

  return (
    <section className="contact" id="contacto">
      <div className="contact__container">
        <div className="contact__description">
          <h2 className="contact__title">Hablemos de tu próximo proyecto</h2>
          <p className="contact__desc">
            Si tienes una propuesta de colaboración o una oportunidad de
            desarrollo, cuéntame en qué estás trabajando.
          </p>
        </div>

        <form className="form">
          <div className="form__field">
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" type="text" placeholder="Tu nombre" required/>
          </div>

          <div className="form__field">
            <label htmlFor="correo">Correo electrónico</label>
            <input id="correo" name="correo" type="email" placeholder="tucorreo@ejemplo.com" required/>
          </div>

          <div className="form__field form__field--full">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea id="mensaje" name="mensaje" rows={5} placeholder="Cuéntame sobre el proyecto..." required/>
          </div>

          <div className="form__actions">
            <button type="submit" className="btn__1">
              Enviar mensaje
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Formulario;