import { useEffect, useState } from "react";
import usuariosBase from "../../../data/usuarios.json";
import "../styles/Usuarios.css";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modal, setModal] = useState(false);

  const [nuevoUsuario, setNuevoUsuario] = useState({
    nombre: "",
    apellido: "",
    correo: "",
    clave: "",
    rol: "estudiante",
  });

  useEffect(() => {
    const guardados = localStorage.getItem("usuariosSistema");

    if (guardados) {
      setUsuarios(JSON.parse(guardados));
    } else {
      setUsuarios(usuariosBase);
      localStorage.setItem("usuariosSistema", JSON.stringify(usuariosBase));
    }
  }, []);

  const guardarUsuarios = (lista) => {
    setUsuarios(lista);
    localStorage.setItem("usuariosSistema", JSON.stringify(lista));
  };

  const agregarUsuario = (e) => {
    e.preventDefault();

    const usuario = {
      id: Date.now(),
      ...nuevoUsuario,
    };

    const nuevaLista = [...usuarios, usuario];
    guardarUsuarios(nuevaLista);

    setNuevoUsuario({
      nombre: "",
      apellido: "",
      correo: "",
      clave: "",
      rol: "estudiante",
    });

    setModal(false);
  };

  const eliminarUsuario = (id) => {
    const confirmar = confirm("¿Deseas eliminar este usuario?");
    if (!confirmar) return;

    const nuevaLista = usuarios.filter((u) => u.id !== id);
    guardarUsuarios(nuevaLista);
  };

  const usuariosFiltrados = usuarios.filter((u) =>
    `${u.nombre} ${u.apellido} ${u.correo} ${u.rol}`
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );

  return (
    <div className="usuarios-page">
      <section className="usuarios-header">
        <div>
          <p>Gestión administrativa</p>
          <h1>Usuarios del sistema</h1>
          <span>Administra estudiantes, docentes y administradores.</span>
        </div>

        <button onClick={() => setModal(true)}>Agregar usuario</button>
      </section>

      <section className="usuarios-tools">
        <input
          type="text"
          placeholder="Buscar usuario..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </section>

      <section className="usuarios-table-card">
        <table>
          <thead>
            <tr>
              <th>Nombre completo</th>
              <th>Correo institucional</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>

          <tbody>
            {usuariosFiltrados.map((u) => (
              <tr key={u.id}>
                <td>{u.nombre} {u.apellido}</td>
                <td>{u.correo}</td>
                <td>{u.rol}</td>
                <td><span className="badge">Activo</span></td>
                <td>
                  <button className="delete-btn" onClick={() => eliminarUsuario(u.id)}>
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
          <form className="modal-card" onSubmit={agregarUsuario}>
            <h2>Agregar usuario</h2>

            <input
              type="text"
              placeholder="Nombre"
              value={nuevoUsuario.nombre}
              onChange={(e) =>
                setNuevoUsuario({ ...nuevoUsuario, nombre: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Apellido"
              value={nuevoUsuario.apellido}
              onChange={(e) =>
                setNuevoUsuario({ ...nuevoUsuario, apellido: e.target.value })
              }
              required
            />

            <input
              type="email"
              placeholder="correo@live.uleam.edu.ec"
              value={nuevoUsuario.correo}
              onChange={(e) =>
                setNuevoUsuario({ ...nuevoUsuario, correo: e.target.value })
              }
              required
            />

            <input
              type="password"
              placeholder="Contraseña"
              value={nuevoUsuario.clave}
              onChange={(e) =>
                setNuevoUsuario({ ...nuevoUsuario, clave: e.target.value })
              }
              required
            />

            <select
              value={nuevoUsuario.rol}
              onChange={(e) =>
                setNuevoUsuario({ ...nuevoUsuario, rol: e.target.value })
              }
            >
              <option value="estudiante">Estudiante</option>
              <option value="docente">Docente</option>
              <option value="administrador">Administrador</option>
            </select>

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

export default Usuarios;