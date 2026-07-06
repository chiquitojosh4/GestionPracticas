import empresasBase from "../../../data/empresas.json";
import usuariosBase from "../../../data/usuarios.json";
import "../styles/Empresa.css";

function Empresa() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

  const empresas =
    JSON.parse(localStorage.getItem("empresasSistema")) || empresasBase;

  const usuarios =
    JSON.parse(localStorage.getItem("usuariosSistema")) || usuariosBase;

  const asignacionesEmpresas =
    JSON.parse(localStorage.getItem("asignacionesPracticas")) || [];

  const asignacionesDocentes =
    JSON.parse(localStorage.getItem("asignacionesDocentes")) || [];

  const asignacionEmpresa = asignacionesEmpresas.find(
    (a) => a.estudianteId === usuarioActivo.id
  );

  const empresa = empresas.find((e) => e.id === asignacionEmpresa?.empresaId);

  const asignacionDocente = asignacionesDocentes.find(
    (a) => a.estudianteId === usuarioActivo.id
  );

  const docente = usuarios.find((u) => u.id === asignacionDocente?.docenteId);

  if (!empresa) {
    return (
      <div className="empresa-page">
        <section className="empresa-header">
          <p>Empresa asignada</p>
          <h1>Sin empresa asignada</h1>
          <span>Tu docente aún no ha asignado una empresa para tus prácticas.</span>
        </section>
      </div>
    );
  }

  return (
    <div className="empresa-page">
      <section className="empresa-header">
        <p>Empresa asignada</p>
        <h1>{empresa.nombre}</h1>
        <span>Información de la empresa donde realizas tus prácticas.</span>
      </section>

      <section className="empresa-grid">
        <div className="empresa-card">
          <h3>Dirección</h3>
          <p>{empresa.direccion}</p>
        </div>

        <div className="empresa-card">
          <h3>Tutor empresarial</h3>
          <p>{empresa.tutor}</p>
        </div>

        <div className="empresa-card">
          <h3>Teléfono</h3>
          <p>{empresa.telefono || "No registrado"}</p>
        </div>

        <div className="empresa-card">
          <h3>Docente académico</h3>
          <p>
            {docente
              ? `${docente.nombre} ${docente.apellido}`
              : "Sin docente asignado"}
          </p>
        </div>
      </section>

      <section className="empresa-info">
        <h2>Detalle de práctica</h2>
        <p>
          El estudiante realizará sus actividades preprofesionales bajo el
          seguimiento del tutor empresarial y la supervisión del docente académico
          asignado por la universidad.
        </p>
      </section>
    </div>
  );
}

export default Empresa;