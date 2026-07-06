import { useEffect, useState } from "react";
import empresasBase from "../../../data/empresas.json";
import "../styles/Empresas.css";

function Empresas() {
  const [empresas, setEmpresas] = useState([]);
  const [modal, setModal] = useState(false);
  const [busqueda, setBusqueda] = useState("");

  const [nuevaEmpresa, setNuevaEmpresa] = useState({
    nombre: "",
    direccion: "",
    tutor: "",
    telefono: "",
  });

  useEffect(() => {
    const guardadas = localStorage.getItem("empresasSistema");

    if (guardadas) {
      setEmpresas(JSON.parse(guardadas));
    } else {
      setEmpresas(empresasBase);
      localStorage.setItem("empresasSistema", JSON.stringify(empresasBase));
    }
  }, []);

  const guardarEmpresas = (lista) => {
    setEmpresas(lista);
    localStorage.setItem("empresasSistema", JSON.stringify(lista));
  };

  const agregarEmpresa = (e) => {
    e.preventDefault();

    const empresa = {
      id: Date.now(),
      ...nuevaEmpresa,
      estado: "Activa",
    };

    guardarEmpresas([...empresas, empresa]);

    setNuevaEmpresa({
      nombre: "",
      direccion: "",
      tutor: "",
      telefono: "",
    });

    setModal(false);
  };

  const eliminarEmpresa = (id) => {
    const confirmar = confirm("¿Deseas eliminar esta empresa?");
    if (!confirmar) return;

    guardarEmpresas(empresas.filter((e) => e.id !== id));
  };

  const empresasFiltradas = empresas.filter((e) =>
    `${e.nombre} ${e.direccion} ${e.tutor}`
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );

  return (
    <div className="empresas-page">
      <section className="empresas-header">
        <div>
          <p>Gestión administrativa</p>
          <h1>Empresas</h1>
          <span>Registra empresas para prácticas preprofesionales.</span>
        </div>

        <button onClick={() => setModal(true)}>Agregar empresa</button>
      </section>

      <section className="empresas-tools">
        <input
          type="text"
          placeholder="Buscar empresa..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </section>

      <section className="empresas-table-card">
        <table>
          <thead>
            <tr>
              <th>Empresa</th>
              <th>Dirección</th>
              <th>Tutor empresarial</th>
              <th>Teléfono</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>

          <tbody>
            {empresasFiltradas.map((empresa) => (
              <tr key={empresa.id}>
                <td>{empresa.nombre}</td>
                <td>{empresa.direccion}</td>
                <td>{empresa.tutor}</td>
                <td>{empresa.telefono || "No registrado"}</td>
                <td>
                  <span className="badge">Activa</span>
                </td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => eliminarEmpresa(empresa.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {modal && (
        <div className="modal-bg">
          <form className="modal-card" onSubmit={agregarEmpresa}>
            <h2>Agregar empresa</h2>

            <input
              type="text"
              placeholder="Nombre de la empresa"
              value={nuevaEmpresa.nombre}
              onChange={(e) =>
                setNuevaEmpresa({ ...nuevaEmpresa, nombre: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Dirección"
              value={nuevaEmpresa.direccion}
              onChange={(e) =>
                setNuevaEmpresa({ ...nuevaEmpresa, direccion: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Tutor empresarial"
              value={nuevaEmpresa.tutor}
              onChange={(e) =>
                setNuevaEmpresa({ ...nuevaEmpresa, tutor: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Teléfono"
              value={nuevaEmpresa.telefono}
              onChange={(e) =>
                setNuevaEmpresa({ ...nuevaEmpresa, telefono: e.target.value })
              }
            />

            <div className="modal-actions">
              <button type="button" onClick={() => setModal(false)}>
                Cancelar
              </button>
              <button type="submit">Guardar</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Empresas;