import nosotros from "../assets/img/nosotros.png";
import "./Nosotros.css";

function Nosotros() {
  return (
    <>
      <section className="historia">
        <img src={nosotros} alt="Nuestra historia del Colegio Horizonte" className="historia-imagen" />
        <div>
          <h2 className="titulo-seccion">Quiénes somos</h2>
          <p>
            El Colegio Horizonte nació en 2001 como una apuesta de la comunidad por una
            educación de calidad en el Cauca.
          </p>
        </div>
      </section>

      <section className="pilares">
        <article className="tarjeta pilar">
          <h3>Misión</h3>
          <p>Formar personas íntegras, críticas y competentes que aporten al desarrollo de su región.</p>
        </article>
        <article className="tarjeta pilar">
          <h3>Visión</h3>
          <p>En 2030 ser reconocidos como el colegio líder en innovación educativa del suroccidente colombiano.</p>
        </article>
        <article className="tarjeta pilar">
          <h3>Valores</h3>
          <ul>
            <li>Respeto</li>
            <li>Responsabilidad</li>
            <li>Solidaridad</li>
          </ul>
        </article>
      </section>
    </>
  );
}

export default Nosotros;
