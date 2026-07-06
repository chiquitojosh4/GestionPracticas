import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/layout/Layout/Layout";
import Login from "./modules/auth/Login";

import Estudiante from "./modules/estudiante/Estudiante";
import Actividades from "./modules/estudiante/pages/Actividades";
import Empresa from "./modules/estudiante/pages/Empresa";
import Documentos from "./modules/estudiante/pages/Documentos";
import Perfil from "./modules/estudiante/pages/Perfil";

import Docente from "./modules/docente/Docente";
import Evaluaciones from "./modules/docente/pages/Evaluaciones";
import ReportesDocente from "./modules/docente/pages/Reportes";

import Administrador from "./modules/administrador/Administrador";
import Usuarios from "./modules/administrador/pages/Usuarios";
import Empresas from "./modules/administrador/pages/Empresas";
import Asignaciones from "./modules/administrador/pages/Asignaciones";
import ReportesAdmin from "./modules/administrador/pages/Reportes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route element={<Layout />}>
          <Route path="/estudiante" element={<Estudiante />} />
          <Route path="/estudiante/actividades" element={<Actividades />} />
          <Route path="/estudiante/empresa" element={<Empresa />} />
          <Route path="/estudiante/documentos" element={<Documentos />} />
          <Route path="/estudiante/perfil" element={<Perfil />} />

          <Route path="/docente" element={<Docente />} />
          <Route path="/docente/estudiantes" element={<Docente />} />
          <Route path="/docente/evaluaciones" element={<Evaluaciones />} />
          <Route path="/docente/reportes" element={<ReportesDocente />} />

          <Route path="/administrador" element={<Administrador />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/empresas" element={<Empresas />} />
          <Route path="/asignaciones" element={<Asignaciones />} />
          <Route path="/admin/reportes" element={<ReportesAdmin />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;