import { FaReact, FaNodeJs, FaGitAlt,FaJava,FaGithub,FaHtml5,FaCss3,FaPython } from 'react-icons/fa';
import { SiPostgresql,SiMongodb,SiExpressdotcom  } from 'react-icons/si';
import './Skills.css'
const tecnologias = [
  { nombre: 'React', Icono: FaReact },
  { nombre: 'Node.js', Icono: FaNodeJs },
  { nombre: 'Java',Icono:FaJava},
  { nombre:'Python',Icono:FaPython},
  { nombre: 'Html',Icono:FaHtml5},
  { nombre: 'Css', Icono:FaCss3},
  { nombre: 'PostgreSQL', Icono: SiPostgresql },
  { nombre: 'MongoDB',Icono:SiMongodb},
  { nombre: 'Express',Icono:SiExpressdotcom},
  { nombre: 'Git', Icono: FaGitAlt },
  { nombre: 'Git-hub',Icono: FaGithub}
];

const Skills = () => {
  return(
    <div id='skills' className='skills__container '>

        <h2 className='skills__title'>Habilidades</h2>

      <div className='Cards'>
        <div className='Card'>
          <h3 className='title__card'>Desarrollo web full stack</h3>
          <p className='description__card'>Creación de interfaces responsivas, consumo y diseño de APIs REST y aplicaciones web modernas.</p>
        </div>
        <div className='Card'>
          <h3 className='title__card'>Backend y bases de datos</h3>
          <p className='description__card'>Modelado relacional y documental, consultas SQL, lógica de negocio y aplicaciones de escritorio.</p>
        </div>
        <div className='Card'>
          <h3 className='title__card'>Datos y automatización</h3>
          <p className='description__card'>Limpieza y procesamiento de datos, generación de KPIs, visualización y scripts de utilidad.</p>
        </div>
        <div className='Card'>
          <h3 className='title__card'>Datos y automatización</h3>
          <p className='description__card'>Limpieza y procesamiento de datos, generación de KPIs, visualización y scripts de utilidad.</p>
        </div>
        <div className='Card'>
          <h3 className='title__card'>IoT, redes e infraestructura</h3>
          <p className='description__card'>Prototipado de monitoreo con sensores, servidores locales en Linux, control de versiones y despliegue.</p>
        </div>
      </div>
      <div className="skills__tecnologias">
        <h2>Tecnologias</h2>
        <ul className="hab-list" aria-label="Tecnologías">
          {tecnologias.map(({ nombre, Icono }) => (
            <li key={nombre} className="hab" title={nombre}>
              <Icono size={48} aria-hidden="true" />
              <span>{nombre}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
export default Skills
