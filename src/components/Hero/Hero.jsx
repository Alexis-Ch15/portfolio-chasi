import './Hero.css'
import hero from '../../assets/!Hero!.jpeg'
const Hero = () => {
  return(
    <header>
      <div className="hero__container">
        <div className="hero__izquierdo">
          <h3 className="soy">Hola Soy Alexis</h3>
          <h1 className="hero_title">Desarrollador de software <span>full stack</span></h1>
          <p className="hero_description">Estudio Desarrollo de Software en la EPN y desarrollo aplicaciones web y sistemas con bases de datos.</p>
          <button className='btn_proyectos'>
            <a href="#proyectos">Proyectos</a>
            </button>
        </div>
        <div className="hero__derecho">
          <img src={hero} className="hero__imagen" alt="imagen" />
        </div>
      </div>
      
    </header>
  )
}
export default Hero
