import logo from "../assets/img/logo.svg";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-contenido">
        <img src={logo} alt="Logo del Colegio Horizonte" className="header-logo" />
        <div>
          <h1 className="header-titulo">Colegio Horizonte</h1>
          <p className="header-lema">Educamos para transformar el futuro</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
