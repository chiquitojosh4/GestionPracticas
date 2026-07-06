import { useEffect, useState } from "react";
import usuariosBase from "../../../data/usuarios.json";
import "../styles/Asignaciones.css";

function Asignaciones() {
  const [usuarios, setUsuarios] = useState([]);
  const [asignaciones, setAsignaciones] = useState([]);

  useEffect(() => {
    const usuariosGuardados =
      JSON.parse(localStorage.getItem("usuariosSistema")) || usuariosBase;

    const asignacionesGuardadas =
      JSON.parse(localStorage.getItem("asignacionesDocentes")) || [];

    setUsuarios(usuariosGuardados);
    setAsignaciones(asignacionesGuardadas);
  }, []);

  const estudiantes = usuarios.filter((u) => u.rol === "estudiante");
  const docentes = usuarios.filter((u) => u.rol === "docente");

  const asignarDocente = (estudianteId, docenteId) => {
    const nuevaAsignacion = {
      estudianteId,
      docenteId: Number(docenteId),
    };

    const actualizadas = asignaciones.filter(
      (a) => a.estudianteId !== estudianteId
    );

    const nuevaLista = [...actualizadas, nuevaAsignacion];

    setAsignaciones(nuevaLista);
    localStorage.setItem("asignacionesDocentes", JSON.stringify(nuevaLista));
  };

  const obtenerDocente = (estudianteId) => {
    const asignacion = asignaciones.find(
      (a) => a.estudianteId === estudianteId
    );

    if (!asignacion) return "Sin asignar";

    const docente = usuarios.find((u) => u.id === asignacion.docenteId);

    return docente ? `${docente.nombre} ${docente.apellido}` : "Sin asignar";
  };

  return (
    <div className="asignaciones-page">
      <section className="asignaciones-header">
        <div>
          <p>Gestión académica</p>
          <h1>Asignar docentes</h1>
          <span>Asigna un docente responsable a cada estudiante.</span>
        </div>
      </section>

      <section className="asignaciones-table-card">
        <table>
          <thead>
            <tr>
              <th>Estudiante</th>
              <th>Correo</th>
              <th>Docente actual</th>
              <th>Asignar docente</th>
            </tr>
          </thead>

          <tbody>
            {estudiantes.map((estudiante) => (
              <tr key={estudiante.id}>
                <td>
                  {estudiante.nombre} {estudiante.apellido}
                </td>
                <td>{estudiante.correo}</td>
                <td>
                  <span className="docente-badge">
                    {obtenerDocente(estudiante.id)}
                  </span>
                </td>
                <td>
                  <select
                    defaultValue=""
                    onChange={(e) =>
                      asignarDocente(estudiante.id, e.target.value)
                    }
                  >
                    <option value="" disabled>
                      Seleccionar docente
                    </option>

                    {docentes.map((docente) => (
                      <option key={docente.id} value={docente.id}>
                        {docente.nombre} {docente.apellido}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Asignaciones;