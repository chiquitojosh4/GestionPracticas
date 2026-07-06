import { useEffect, useState } from "react";
import usuariosBase from "../../../data/usuarios.json";
import "../Docente.css";

function Evaluaciones() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

  const [usuarios, setUsuarios] = useState([]);
  const [documentos, setDocumentos] = useState([]);
  const [asignaciones, setAsignaciones] = useState([]);

  useEffect(() => {
    setUsuarios(JSON.parse(localStorage.getItem("usuariosSistema")) || usuariosBase);
    setDocumentos(JSON.parse(localStorage.getItem("documentosSistema")) || []);
    setAsignaciones(JSON.parse(localStorage.getItem("asignacionesDocentes")) || []);
  }, []);

  const estudiantesAsignadosIds = asignaciones
    .filter((a) => a.docenteId === usuarioActivo.id)
    .map((a) => a.estudianteId);

  const documentosMisEstudiantes = documentos.filter((doc) =>
    estudiantesAsignadosIds.includes(doc.estudianteId)
  );

  const obtenerEstudiante = (id) => {
    const estudiante = usuarios.find((u) => u.id === id);
    return estudiante ? `${estudiante.nombre} ${estudiante.apellido}` : "No encontrado";
  };

  const cambiarEstadoDocumento = (id, estado) => {
    const actualizados = documentos.map((doc) =>
      doc.id === id ? { ...doc, estado } : doc
    );

    setDocumentos(actualizados);
    localStorage.setItem("documentosSistema", JSON.stringify(actualizados));
  };

  return (
    <div className="docente-page">
      <section className="docente-hero">
        <div>
          <p>Evaluaciones</p>
          <h1>Revisión de documentos</h1>
          <span>Aprueba o rechaza documentos enviados por tus estudiantes.</span>
        </div>
      </section>

      <section className="docente-table-card">
        <h2>Documentos por revisar</h2>

        <table>
          <thead>
            <tr>
              <th>Estudiante</th>
              <th>Documento</th>
              <th>Archivo</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>

          <tbody>
            {documentosMisEstudiantes.length === 0 ? (
              <tr>
                <td colSpan="6">No hay documentos registrados.</td>
              </tr>
            ) : (
              documentosMisEstudiantes.map((doc) => (
                <tr key={doc.id}>
                  <td>{obtenerEstudiante(doc.estudianteId)}</td>
                  <td>{doc.tipo}</td>
                  <td>{doc.nombre}</td>
                  <td>{doc.fecha}</td>
                  <td>
                    <span className="empresa-badge">{doc.estado}</span>
                  </td>
                  <td>
                    {doc.estado === "Pendiente" ? (
                      <div className="acciones-docente">
                        <button
                          className="aprobar-btn"
                          onClick={() => cambiarEstadoDocumento(doc.id, "Aprobado")}
                        >
                          Aprobar
                        </button>
                        <button
                          className="rechazar-btn"
                          onClick={() => cambiarEstadoDocumento(doc.id, "Rechazado")}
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

export default Evaluaciones;