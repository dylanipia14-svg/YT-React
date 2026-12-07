import primaria from "../assets/img/primaria.png";
import secundaria from "../assets/img/secundaria.png";
import mediaTecnica from "../assets/img/media-tecnica.png";
import "./Programas.css";
const programas = [
  {
    id: 1,
    nombre: "Primaria",
    imagen: primaria,
    descripcion: "Grados 1.° a 5.°. Lectura, matemáticas y exploración del entorno.",
  },
  {
    id: 2,
    nombre: "Secundaria",
    imagen: secundaria,
    descripcion: "Grados 6.° a 9.°. Ciencias, inglés y pensamiento computacional.",
  },
  {
    id: 3,
    nombre: "Media técnica",
    imagen: mediaTecnica,
    descripcion: "Grados 10.° y 11.° con énfasis en desarrollo de software, en articulación con el SENA.",
  },
];

function Programas() {
  return (
    <section>
      <h2 className="titulo-seccion">Nuestros programas</h2>
      <div className="programas">
    {programas.map((programa) => (
    <article key={programa.id} className="tarjeta programa">
         <img
            src={programa.imagen}
            alt={`Programa de ${programa.nombre}`}
            className="programa-imagen"
         />
     <div className="programa-info">
            <h3>{programa.nombre}</h3>
            <p>{programa.descripcion}</p>
         </div>
        </article>
    ))}
     </div>
</section>
  );
}
export default Programas;