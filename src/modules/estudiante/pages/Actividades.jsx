import { useState } from "react";
import actividadesBase from "../../../data/actividades.json";
import "../styles/Actividades.css";

function Actividades() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

  const actividadesGuardadas =
    JSON.parse(localStorage.getItem("actividadesSistema")) || actividadesBase;

  const [actividades, setActividades] = useState(actividadesGuardadas);

  const misActividades = actividades.filter(
    (act) => act.estudiante === usuarioActivo.id
  );

  const eliminarActividad = (id) => {
    const confirmar = confirm("¿Deseas eliminar esta actividad?");
    if (!confirmar) return;

    const nuevaLista = actividades.filter((act) => act.id !== id);
    setActividades(nuevaLista);
    localStorage.setItem("actividadesSistema", JSON.stringify(nuevaLista));
  };

  return (
    <div className="actividades-page">
      <section className="actividades-header">
        <p>Control de actividades</p>
        <h1>Mis actividades</h1>
        <span>Consulta el estado de tus actividades registradas.</span>
      </section>

      <section className="actividades-list-card">
        {misActividades.length === 0 ? (
          <p className="empty-text">No tienes actividades registradas.</p>
        ) : (
          misActividades.map((act) => (
            <div className="actividad-card" key={act.id}>
              <div>
                <h3>{act.titulo}</h3>
                <p>{act.descripcion}</p>
                <span>{act.horas} horas registradas</span>
              </div>

              <div className="actividad-right">
                <span className={`estado ${act.estado.toLowerCase()}`}>
                  {act.estado}
                </span>

                {act.estado !== "Aprobado" && (
                  <button onClick={() => eliminarActividad(act.id)}>
                    Eliminar
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default Actividades;