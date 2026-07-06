import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Button,
  Chip,
} from "@mui/material";

import empresasBase from "../../../data/empresas.json";
import usuariosBase from "../../../data/usuarios.json";
import actividadesBase from "../../../data/actividades.json";
import "./../styles/Dashboard.css";

function Dashboard() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

  const empresas =
    JSON.parse(localStorage.getItem("empresasSistema")) || empresasBase;

  const usuarios =
    JSON.parse(localStorage.getItem("usuariosSistema")) || usuariosBase;

  const asignacionesEmpresas =
    JSON.parse(localStorage.getItem("asignacionesPracticas")) || [];

  const asignacionesDocentes =
    JSON.parse(localStorage.getItem("asignacionesDocentes")) || [];

  const actividadesGuardadas =
    JSON.parse(localStorage.getItem("actividadesSistema")) || actividadesBase;

  const [actividades, setActividades] = useState(actividadesGuardadas);
  const [modal, setModal] = useState(false);
  const [modoEditar, setModoEditar] = useState(false);
  const [actividadEditando, setActividadEditando] = useState(null);

  const [formActividad, setFormActividad] = useState({
    titulo: "",
    horas: "",
    descripcion: "",
  });

  const asignacionEmpresa = asignacionesEmpresas.find(
    (a) => a.estudianteId === usuarioActivo.id
  );

  const empresaAsignada = empresas.find(
    (e) => e.id === asignacionEmpresa?.empresaId
  );

  const asignacionDocente = asignacionesDocentes.find(
    (a) => a.estudianteId === usuarioActivo.id
  );

  const docenteAsignado = usuarios.find(
    (u) => u.id === asignacionDocente?.docenteId
  );

  const actividadesEstudiante = actividades.filter(
    (a) => a.estudiante === usuarioActivo.id
  );

  const actividadesAprobadas = actividadesEstudiante.filter(
    (a) => a.estado === "Aprobado"
  );

  const horasAprobadas = actividadesAprobadas.reduce(
    (total, act) => total + Number(act.horas),
    0
  );

  const horasTotales = 240;
  const progreso = Math.min((horasAprobadas / horasTotales) * 100, 100);

  const abrirModalCrear = () => {
    setModoEditar(false);
    setActividadEditando(null);
    setFormActividad({
      titulo: "",
      horas: "",
      descripcion: "",
    });
    setModal(true);
  };

  const abrirModalEditar = (actividad) => {
    setModoEditar(true);
    setActividadEditando(actividad);

    setFormActividad({
      titulo: actividad.titulo,
      horas: actividad.horas,
      descripcion: actividad.descripcion,
    });

    setModal(true);
  };

  const guardarActividad = (e) => {
    e.preventDefault();

    let nuevaLista;

    if (modoEditar) {
      nuevaLista = actividades.map((act) =>
        act.id === actividadEditando.id
          ? {
              ...act,
              titulo: formActividad.titulo,
              descripcion: formActividad.descripcion,
              horas: Number(formActividad.horas),
              estado: "Pendiente",
              progreso: 0,
            }
          : act
      );
    } else {
      const actividad = {
        id: Date.now(),
        estudiante: usuarioActivo.id,
        titulo: formActividad.titulo,
        descripcion: formActividad.descripcion,
        horas: Number(formActividad.horas),
        estado: "Pendiente",
        progreso: 0,
      };

      nuevaLista = [...actividades, actividad];
    }

    setActividades(nuevaLista);
    localStorage.setItem("actividadesSistema", JSON.stringify(nuevaLista));

    setFormActividad({
      titulo: "",
      horas: "",
      descripcion: "",
    });

    setModoEditar(false);
    setActividadEditando(null);
    setModal(false);
  };

  const eliminarActividad = (id) => {
    const confirmar = confirm("¿Deseas eliminar esta actividad?");
    if (!confirmar) return;

    const nuevaLista = actividades.filter((act) => act.id !== id);
    setActividades(nuevaLista);
    localStorage.setItem("actividadesSistema", JSON.stringify(nuevaLista));
  };

  const puedeModificar = (estado) => {
    return estado === "Pendiente" || estado === "Rechazado";
  };

  return (
    <div className="student-dashboard">
      <section className="hero-dashboard">
        <div>
          <p className="tag">Practicante activo</p>
          <h1>Bienvenido, {usuarioActivo.nombre}</h1>
          <p>Registra tus actividades y espera la aprobación del docente.</p>
        </div>

        <Button
          variant="contained"
          className="hero-btn"
          onClick={abrirModalCrear}
        >
          Registrar actividad
        </Button>
      </section>

      <section className="stats-grid">
        <Card className="stat-card">
          <CardContent>
            <Typography variant="h6">Horas aprobadas</Typography>
            <h2>
              {horasAprobadas} / {horasTotales}
            </h2>
            <LinearProgress variant="determinate" value={progreso} />
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent>
            <Typography variant="h6">Empresa</Typography>
            <h2>{empresaAsignada?.nombre || "Sin asignar"}</h2>
            <p>{empresaAsignada?.direccion || "Pendiente"}</p>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent>
            <Typography variant="h6">Tutor académico</Typography>
            <h2>
              {docenteAsignado
                ? `${docenteAsignado.nombre} ${docenteAsignado.apellido}`
                : "Sin asignar"}
            </h2>
            <p>Docente responsable</p>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent>
            <Typography variant="h6">Tutor empresarial</Typography>
            <h2>{empresaAsignada?.tutor || "Sin tutor"}</h2>
            <p>Responsable en la empresa</p>
          </CardContent>
        </Card>
      </section>

      <section className="activities-panel">
        <div className="section-title">
          <h2>Mis actividades</h2>
          <Button variant="outlined" onClick={abrirModalCrear}>
            Nueva actividad
          </Button>
        </div>

        <div className="activities-list">
          {actividadesEstudiante.length === 0 ? (
            <p>No tienes actividades registradas todavía.</p>
          ) : (
            actividadesEstudiante.map((act) => (
              <div className="activity-row" key={act.id}>
                <div>
                  <h3>{act.titulo}</h3>
                  <p>{act.descripcion}</p>
                  <p>{act.horas} horas registradas</p>
                </div>

                <div className="activity-progress">
                  <LinearProgress
                    variant="determinate"
                    value={act.estado === "Aprobado" ? 100 : 0}
                  />
                  <span>{act.estado === "Aprobado" ? "100%" : "0%"}</span>
                </div>

                <div className="activity-actions">
                  <Chip label={act.estado} className="activity-chip" />

                  {puedeModificar(act.estado) ? (
                    <div className="student-actions">
                      <button onClick={() => abrirModalEditar(act)}>
                        Editar
                      </button>
                      <button onClick={() => eliminarActividad(act.id)}>
                        Eliminar
                      </button>
                    </div>
                  ) : (
                    <span className="locked-text">Bloqueado</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {modal && (
        <div className="modal-bg">
          <form className="modal-card" onSubmit={guardarActividad}>
            <h2>{modoEditar ? "Editar actividad" : "Registrar actividad"}</h2>

            <input
              type="text"
              placeholder="Título de la actividad"
              value={formActividad.titulo}
              onChange={(e) =>
                setFormActividad({
                  ...formActividad,
                  titulo: e.target.value,
                })
              }
              required
            />

            <input
              type="number"
              placeholder="Horas trabajadas"
              value={formActividad.horas}
              onChange={(e) =>
                setFormActividad({
                  ...formActividad,
                  horas: e.target.value,
                })
              }
              required
            />

            <textarea
              placeholder="Descripción"
              value={formActividad.descripcion}
              onChange={(e) =>
                setFormActividad({
                  ...formActividad,
                  descripcion: e.target.value,
                })
              }
              required
            ></textarea>

            <div className="modal-actions">
              <button type="button" onClick={() => setModal(false)}>
                Cancelar
              </button>
              <button type="submit">
                {modoEditar ? "Actualizar" : "Guardar"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Dashboard;