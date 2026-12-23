import './About.css'
import about from '../../assets/about.jpeg'
const About = () => {
  return(
    <div className='about__container' id='about'>
      <div></div>
        <div className="about__img">
          <figure className='olap'>
            <img src={about} className='img_dora' alt="no vale esta cosas" />
          </figure>
        </div>
      <div className='about__description'>
        <h2 className="about__title">Sobre mí</h2>
        <p className='abot_desc'>Estudio Tecnología Superior en Desarrollo de Software en la Escuela Politécnica Nacional (Quito), con enfoque práctico en diseño de interfaces y en el desarrollo de soluciones de principio a fin con estructuras como MVC y DAO.

Busco oportunidades para aportar en equipos de desarrollo web, backend o software a medida y seguir creciendo en arquitectura de software.</p>
      </div>
    </div>
  )
}


export default About