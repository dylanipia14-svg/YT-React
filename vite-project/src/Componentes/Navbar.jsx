import {NavLink} from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return(
        <nav className="navbar">
        <ul className="navbar-lista">
        <li><NavLink to="/" end className="navbar-enlace">Inicio</NavLink></li>
        <li><NavLink to="/nosotros" className="navbar-enlace">Nosotros</NavLink></li>
        <li><NavLink to="/programas" className="navbar-enlace">Programas</NavLink></li>
       <li><NavLink to="/Admisiones" className="navbar-enlace">Admisiones</NavLink></li>
       <li><NavLink to="/contacto" className="navbar-enlace">Contacto</NavLink></li>
      </ul>
    </nav>
  );
}
export default Navbar;