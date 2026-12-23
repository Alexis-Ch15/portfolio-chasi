import { Link } from "react-router";
import "./Navbar.css"
const Navbar = () => {
  return(
    <nav className="nav_container">
      <div className="nav_log">Alexis Chasi</div>
      <div className="nav_content">
        <ul>
          <li className="un">
            <a href="#proyectos">Proyectos</a></li>
          <li className="un">
            <a href="#skills">Habilidades</a></li>
          <li className="un">
            <a href="#about">Sobre MI</a></li>
          <li className="un">
            <a href="#contacto">Contacto</a></li>
        </ul>
      </div>
      <div className="nav_actions">
        <div className="nav_botton">
          <Link to="/login">Login</Link>
        </div>
        <div className="nav_botton">
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </div>
    </nav>
  )
}
export default Navbar