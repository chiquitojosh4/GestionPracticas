import usuariosBase from "../../../data/usuarios.json";
import actividadesBase from "../../../data/actividades.json";
import StatCard from "../../../components/common/StatCard/StatCard";
import "../Docente.css";

function Reportes() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

  const usuarios =
    JSON.parse(localStorage.getItem("usuariosSistema")) || usuariosBase;

  const actividades =
    JSON.parse(localStorage.getItem("actividadesSistema")) || actividadesBase;

  const documentos =
    JSON.parse(localStorage.getItem("documentosSistema")) || [];

  const asignaciones =
    JSON.parse(localStorage.getItem("asignacionesDocentes")) || [];

  const estudiantesIds = asignaciones
    .filter((a) => a.docenteId === usuarioActivo.id)
    .map((a) => a.estudianteId);

  const misEstudiantes = usuarios.filter((u) => estudiantesIds.includes(u.id));

  const actividadesMisEstudiantes = actividades.filter((a) =>
    estudiantesIds.includes(a.estudiante)
  );

  const documentosMisEstudiantes = documentos.filter((d) =>
    estudiantesIds.includes(d.estudianteId)
  );

  const pendientes = actividadesMisEstudiantes.filter(
    (a) => a.estado === "Pendiente"
  );

  const aprobadas = actividadesMisEstudiantes.filter(
    (a) => a.estado === "Aprobado"
  );

  const horasAprobadas = aprobadas.reduce(
    (total, act) => total + Number(act.horas),
    0
  );

  return (
    <div className="docente-page">
      <section className="docente-hero">
        <div>
          <p>Reportes docentes</p>
          <h1>Resumen académico</h1>
          <span>Estadísticas de tus estudiantes asignados.</span>
        </div>
      </section>

      <section className="admin-stats">
        <StatCard
          titulo="Estudiantes"
          valor={misEstudiantes.length}
          descripcion="Asignados"
          icono="🎓"
        />
        <StatCard
          titulo="Pendientes"
          valor={pendientes.length}
          descripcion="Actividades"
          icono="⏳"
        />
        <StatCard
          titulo="Aprobadas"
          valor={aprobadas.length}
          descripcion="Actividades"
          icono="✅"
        />
        <StatCard
          titulo="Horas aprobadas"
          valor={horasAprobadas}
          descripcion="Supervisadas"
          icono="⏱️"
        />
        <StatCard
          titulo="Documentos"
          valor={documentosMisEstudiantes.length}
          descripcion="Registrados"
          icono="📄"
        />
      </section>
    </div>
  );
}

export default Reportes;