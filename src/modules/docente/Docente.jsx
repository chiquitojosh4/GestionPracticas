import { useEffect, useState } from "react";
import empresasBase from "../../data/empresas.json";
import usuariosBase from "../../data/usuarios.json";
import actividadesBase from "../../data/actividades.json";
import "./Docente.css";

function Docente() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

  const [usuarios, setUsuarios] = useState([]);
  const [empresas, setEmpresas] = useState([]);
  const [asignacionesDocentes, setAsignacionesDocentes] = useState([]);
  const [asignacionesPracticas, setAsignacionesPracticas] = useState([]);
  const [actividades, setActividades] = useState([]);

  useEffect(() => {
    setUsuarios(JSON.parse(localStorage.getItem("usuariosSistema")) || usuariosBase);
    setEmpresas(JSON.parse(localStorage.getItem("empresasSistema")) || empresasBase);
    setAsignacionesDocentes(
      JSON.parse(localStorage.getItem("asignacionesDocentes")) || []
    );
    setAsignacionesPracticas(
      JSON.parse(localStorage.getItem("asignacionesPracticas")) || []
    );
    setActividades(
      JSON.parse(localStorage.getItem("actividadesSistema")) || actividadesBase
    );
  }, []);

  const estudiantesAsignadosIds = asignacionesDocentes
    .filter((a) => a.docenteId === usuarioActivo.id)
    .map((a) => a.estudianteId);

  const estudiantesAsignados = usuarios.filter(
    (u) => u.rol === "estudiante" && estudiantesAsignadosIds.includes(u.id)
  );

  const asignarEmpresa = (estudianteId, empresaId) => {
    const nuevaAsignacion = {
      estudianteId,
      empresaId: Number(empresaId),
      estado: "Asignado",
    };

    const actualizadas = asignacionesPracticas.filter(
      (a) => a.estudianteId !== estudianteId
    );

    const nuevaLista = [...actualizadas, nuevaAsignacion];

    setAsignacionesPracticas(nuevaLista);
    localStorage.setItem("asignacionesPracticas", JSON.stringify(nuevaLista));
  };

  const obtenerEmpresaAsignada = (estudianteId) => {
    const asignacion = asignacionesPracticas.find(
      (a) => a.estudianteId === estudianteId
    );

    if (!asignacion) return "Sin asignar";

    const empresa = empresas.find((e) => e.id === asignacion.empresaId);

    return empresa ? empresa.nombre : "Sin asignar";
  };

  const cambiarEstadoActividad = (actividadId, nuevoEstado) => {
    const nuevasActividades = actividades.map((act) =>
      act.id === actividadId
        ? {
            ...act,
            estado: nuevoEstado,
            progreso: nuevoEstado === "Aprobado" ? 100 : 0,
          }
        : act
    );

    setActividades(nuevasActividades);
    localStorage.setItem("actividadesSistema", JSON.stringify(nuevasActividades));
  };

  const actividadesDeMisEstudiantes = actividades.filter((act) =>
    estudiantesAsignadosIds.includes(act.estudiante)
  );

  const obtenerNombreEstudiante = (id) => {
    const estudiante = usuarios.find((u) => u.id === id);
    return estudiante
      ? `${estudiante.nombre} ${estudiante.apellido}`
      : "Estudiante no encontrado";
  };

  return (
    <div className="docente-page">
      <section className="docente-hero">
        <div>
          <p>Panel docente</p>
          <h1>Seguimiento académico</h1>
          <span>
            Asigna empresas y revisa actividades de tus estudiantes asignados.
          </span>
        </div>
      </section>

      <section className="docente-table-card">
        <h2>Mis estudiantes</h2>

        <table>
          <thead>
            <tr>
              <th>Estudiante</th>
              <th>Correo</th>
              <th>Empresa actual</th>
              <th>Asignar empresa</th>
            </tr>
          </thead>

          <tbody>
            {estudiantesAsignados.length === 0 ? (
              <tr>
                <td colSpan="4">No tienes estudiantes asignados.</td>
              </tr>
            ) : (
              estudiantesAsignados.map((estudiante) => (
                <tr key={estudiante.id}>
                  <td>
                    {estudiante.nombre} {estudiante.apellido}
                  </td>
                  <td>{estudiante.correo}</td>
                  <td>
                    <span className="empresa-badge">
                      {obtenerEmpresaAsignada(estudiante.id)}
                    </span>
                  </td>
                  <td>
                    <select
                      defaultValue=""
                      onChange={(e) =>
                        asignarEmpresa(estudiante.id, e.target.value)
                      }
                    >
                      <option value="" disabled>
                        Seleccionar empresa
                      </option>

                      {empresas.map((empresa) => (
                        <option key={empresa.id} value={empresa.id}>
                          {empresa.nombre}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>

      <section className="docente-table-card">
        <h2>Actividades por revisar</h2>

        <table>
          <thead>
            <tr>
              <th>Estudiante</th>
              <th>Actividad</th>
              <th>Horas</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>

          <tbody>
            {actividadesDeMisEstudiantes.length === 0 ? (
              <tr>
                <td colSpan="5">No hay actividades registradas.</td>
              </tr>
            ) : (
              actividadesDeMisEstudiantes.map((act) => (
                <tr key={act.id}>
                  <td>{obtenerNombreEstudiante(act.estudiante)}</td>
                  <td>{act.titulo}</td>
                  <td>{act.horas}</td>
                  <td>
                    <span className="empresa-badge">{act.estado}</span>
                  </td>
                  <td>
                    {act.estado === "Pendiente" ? (
                      <div className="acciones-docente">
                        <button
                          className="aprobar-btn"
                          onClick={() =>
                            cambiarEstadoActividad(act.id, "Aprobado")
                          }
                        >
                          Aprobar
                        </button>

                        <button
                          className="rechazar-btn"
                          onClick={() =>
                            cambiarEstadoActividad(act.id, "Rechazado")
                          }
                        >
                          Rechazar
                        </button>
                      </div>
                    ) : (
                      "Revisado"
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Docente;