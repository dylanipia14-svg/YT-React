import admisiones from "../assets/img/admisiones.png";
import "./Admisiones.css";

function Admisiones() {
    return(
        <>
        <section className="proceso">
            <img src={admisiones} alt="Admisiones 2027 del Colegio Horizonte" className="proceso-imagen"/> 
        <div>
            <ol className="proceso-pasos">
                <li>Diligencia el formulario de preinscripción.</li>
                 <li>Entrega los documentos en secretaría.</li>
            <li>Asiste a la entrevista con el estudiante y el acudiente.</li>
            <li>Recibe la respuesta y formaliza la matrícula.</li>
            </ol>
        </div>
        </section>
        <section>
             <h2 className="titulo-seccion">Documentos requeridos</h2>
             <table className="tabla">
                <thead>
                    <tr>
                        <th>Documento</th>
                        <th>Observación</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            Registro civil o tarjeta de identidad
                        </td>
                        <td>
                            Copia legible
                        </td>
                    </tr>
                    <tr>
                        <td>
                            Certificado de notas
                        </td>
                        <td>
                            Último año cursado
                        </td>
                    </tr>
                    <tr>
                        <td>
                            Paz y salvo
                        </td>
                        <td> Del colegio Anterior</td>
                    </tr>
                    <tr>
                        <td>
                            fotos 3x4
                        </td>
                        <td>Fondo blanco, 2 unidades</td>
                    </tr>
                </tbody>
             </table>
        </section>
        </>
    );
}
export default Admisiones;