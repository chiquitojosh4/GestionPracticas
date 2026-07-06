import StatCard from "../../../components/common/StatCard/StatCard";
import empresas from "../../../data/empresas.json";
import estudiantes from "../../../data/estudiantes.json";
import docentes from "../../../data/docentes.json";
import actividades from "../../../data/actividades.json";
import "../styles/Dashboard.css";

function Dashboard() {
  const pendientes = actividades.filter((a) => a.estado === "Pendiente").length;

  return (
    <div className="admin-dashboard">
      <section className="admin-hero">
        <div>
          <p>Panel de control</p>
          <h1>Administrador General</h1>
          <span>Gestiona usuarios, empresas, prácticas y reportes del sistema.</span>
        </div>
      </section>

      <section className="admin-stats">
        <StatCard titulo="Estudiantes" valor={estudiantes.length} descripcion="Registrados" icono="🎓" />
        <StatCard titulo="Docentes" valor={docentes.length} descripcion="Tutores académicos" icono="👨‍🏫" />
        <StatCard titulo="Empresas" valor={empresas.length} descripcion="Convenios activos" icono="🏢" />
        <StatCard titulo="Pendientes" valor={pendientes} descripcion="Actividades por revisar" icono="⏳" />
      </section>

      <section className="admin-panel">
        <div className="panel-header">
          <h2>Resumen de empresas</h2>
          <button>Agregar empresa</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Empresa</th>
              <th>Ciudad</th>
              <th>Tutor empresarial</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {empresas.map((empresa) => (
              <tr key={empresa.id}>
                <td>{empresa.nombre}</td>
                <td>{empresa.direccion}</td>
                <td>{empresa.tutor}</td>
                <td><span className="badge">Activa</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Dashboard;