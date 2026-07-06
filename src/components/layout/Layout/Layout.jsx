import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  Dashboard,
  Assignment,
  Business,
  Description,
  Person,
  Groups,
  BarChart,
  Settings,
  Logout,
  Notifications,
} from "@mui/icons-material";
import menu from "../../../data/menu.json";
import "./Layout.css";

const iconos = {
  Dashboard: <Dashboard />,
  Actividades: <Assignment />,
  Empresa: <Business />,
  Documentos: <Description />,
  Perfil: <Person />,
  Estudiantes: <Groups />,
  Evaluaciones: <Assignment />,
  Usuarios: <Groups />,
  Empresas: <Business />,
  Reportes: <BarChart />,
  Configuración: <Settings />,
};

function Layout() {
  const navigate = useNavigate();
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
  const opciones = menu[usuarioActivo?.rol] || [];

  const iniciales = `${usuarioActivo?.nombre?.[0] || ""}${usuarioActivo?.apellido?.[0] || ""}`;

  const hora = new Date().getHours();
  const saludo =
    hora < 12 ? "Buenos días" : hora < 19 ? "Buenas tardes" : "Buenas noches";

  const cerrarSesion = () => {
    localStorage.removeItem("usuarioActivo");
    navigate("/");
  };

  return (
    <div className="layout-pro">
      <aside className="sidebar-pro">
        <div className="brand">
          <div className="brand-logo">P</div>
          <div>
            <h2>PractiCore</h2>
            <span>ULEAM System</span>
          </div>
        </div>

        <div className="profile-card">
          <div className="avatar">{iniciales}</div>
          <h3>
            {usuarioActivo?.nombre} {usuarioActivo?.apellido}
          </h3>
          <p>{usuarioActivo?.rol}</p>
        </div>

        <nav className="menu-pro">
          {opciones.map((item, index) => (
            <NavLink key={index} to={item.ruta}>
              <span className="menu-icon">{iconos[item.nombre] || <Dashboard />}</span>
              <span>{item.nombre}</span>
            </NavLink>
          ))}
        </nav>

        <button className="logout-btn" onClick={cerrarSesion}>
          <Logout />
          Cerrar sesión
        </button>
      </aside>

      <main className="main-pro">
        <header className="navbar-pro">
          <div>
            <h2>
              {saludo}, {usuarioActivo?.nombre} 👋
            </h2>
            <p>Sistema de Gestión de Prácticas Preprofesionales</p>
          </div>

          <div className="navbar-actions">
            <button>
              <Notifications />
            </button>
            <div className="mini-avatar">{iniciales}</div>
          </div>
        </header>

        <section className="content-pro">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default Layout;