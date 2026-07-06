import usuariosBase from "../../../data/usuarios.json";
import empresasBase from "../../../data/empresas.json";
import actividadesBase from "../../../data/actividades.json";
import StatCard from "../../../components/common/StatCard/StatCard";
import "../styles/Reportes.css";

function Reportes() {
  const usuarios =
    JSON.parse(localStorage.getItem("usuariosSistema")) || usuariosBase;

  const empresas =
    JSON.parse(localStorage.getItem("empresasSistema")) || empresasBase;

  const actividades =
    JSON.parse(localStorage.getItem("actividadesSistema")) || actividadesBase;

  const estudiantes = usuarios.filter((u) => u.rol === "estudiante");
  const docentes = usuarios.filter((u) => u.rol === "docente");

  const aprobadas = actividades.filter((a) => a.estado === "Aprobado");
  const pendientes = actividades.filter((a) => a.estado === "Pendiente");
  const rechazadas = actividades.filter((a) => a.estado === "Rechazado");

  const horasAprobadas = aprobadas.reduce(
    (total, act) => total + Number(act.horas),
    0
  );

  return (
    <div className="reportes-page">
      <section className="reportes-header">
        <p>Estadísticas generales</p>
        <h1>Reportes del sistema</h1>
        <span>Resumen de prácticas, usuarios y actividades.</span>
      </section>

      <section className="reportes-grid">
        <StatCard titulo="Estudiantes" valor={estudiantes.length} descripcion="Registrados" icono="🎓" />
        <StatCard titulo="Docentes" valor={docentes.length} descripcion="Activos" icono="👨‍🏫" />
        <StatCard titulo="Empresas" valor={empresas.length} descripcion="Disponibles" icono="🏢" />
        <StatCard titulo="Horas aprobadas" valor={horasAprobadas} descripcion="Total oficial" icono="⏱️" />
      </section>

      <section className="reportes-grid">
        <StatCard titulo="Aprobadas" valor={aprobadas.length} descripcion="Actividades" icono="✅" />
        <StatCard titulo="Pendientes" valor={pendientes.length} descripcion="Por revisar" icono="⏳" />
        <StatCard titulo="Rechazadas" valor={rechazadas.length} descripcion="Necesitan corrección" icono="❌" />
      </section>
    </div>
  );
}

export default Reportes;