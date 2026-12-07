import contacto from "../assets/img/contacto.png";
import "./Contacto.css";
function Contacto() {
  const manejarEnvio = (evento) => {
    evento.preventDefault();
    alert("¡Gracias! Tu mensaje fue enviado.");
    evento.target.reset();
  };
  return (
     <section className="contacto">
        <div>
        <h2 className="titulo-seccion">Contáctanos</h2>
        <img src={contacto} alt="Contáctanos Colegio Horizonte" className="contacto-imagen" />
        <p className="contacto-texto">
          Escríbenos y te responderemos en menos de 24 horas hábiles YT.
     </p>
</div>

<form className="tarjeta formulario" onSubmit={manejarEnvio}>
    <label htmlFor="nombre">Nombre completo</label>
    <input type="text" id="nombre" name="nombre" required />
<label htmlFor="correo">Correo electrónico</label>
 <input type="email" id="correo" name="correo" required />
  <label htmlFor="asunto">Asunto</label>
<select id="asunto" name="asunto" defaultValue="informacion">
<option value="informacion">Información general</option>
 <option value="admisiones">Admisiones</option>
<option value="otro">Otro</option>
 </select>
        <label htmlFor="mensaje">Mensaje</label>
        <textarea id="mensaje" name="mensaje" rows="5" required></textarea>

    <button type="submit" className="boton">Enviar YT</button>
    </form>
</section>
  );
}
export default Contacto;