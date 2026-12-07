import {Link} from "react-router-dom";
import banner from "../assets/img/banner.png";
import "../Inicio.css";
function Inicio() {
    return(<> 
    <section className="banner">
        <img src={banner} alt="Estudiantes del Colegio Horizonte" className="banner-imagen" />
        <div className="banner-texto">
            <h2>Bienvenidos al Colegio Horizonte</h2>
            <p>Más de 25 años formando niños y jóvenes con valores, ciencia y tecnología.</p>
            <Link to="/Admisiones" className="boton">Inscribete Ahora</Link>
        </div>
    </section>
    <section> 
        <h2 className="titulo-seccion">¿Por qué elegirnos?</h2>
        <div className="razones">
            <article className="razon"> 
                <h3>Docentes calificados</h3>
                <p>Profesores con formacion de posgrado y actualizacion constante.</p>
            </article>
            <article className="razon">
                <h3>Formacion Integral</h3>
                <p>Arte, deporte y convivencia cómo parte del dia a dia</p>
            </article>
        </div>
    </section>
    </>);
    }
    export default Inicio;
