import { Link } from "react-router-dom";
import banner from "../assets/img/banner.png";
import "./Inicio.css";

function Inicio() {
  return (
    <>
      <section className="banner">
        <img src={banner} alt="Estudiantes del Colegio Horizonte" className="banner-imagen" />
        <div className="banner-texto">
          <h2>Bienvenidos al Colegio Horizonte</h2>
          <p>Más de 25 años formando niños y jóvenes con valores, ciencia y tecnología.</p>
          <Link to="/admisiones" className="boton">Inscríbete ahora</Link>
        </div>
      </section>

      <section>
        <h2 className="titulo-seccion">¿Por qué elegirnos?</h2>
        <div className="razones">
          <article className="tarjeta razon">
            <h3>Docentes calificados</h3>
            <p>Profesores con formación de posgrado y actualización constante.</p>
          </article>
          <article className="tarjeta razon">
            <h3>Laboratorios modernos</h3>
            <p>Salas de sistemas, robótica y ciencias naturales.</p>
          </article>
          <article className="tarjeta razon">
            <h3>Formación integral</h3>
            <p>Arte, deporte y convivencia como parte del día a día.</p>
          </article>
        </div>
      </section>
    </>
  );
}

export default Inicio;
