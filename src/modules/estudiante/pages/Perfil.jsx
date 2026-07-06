import { useState } from "react";
import usuariosBase from "../../../data/usuarios.json";
import "../styles/Perfil.css";

function Perfil() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

  const usuarios =
    JSON.parse(localStorage.getItem("usuariosSistema")) || usuariosBase;

  const usuarioActual =
    usuarios.find((u) => u.id === usuarioActivo.id) || usuarioActivo;

  const [form, setForm] = useState({
    nombre: usuarioActual.nombre || "",
    apellido: usuarioActual.apellido || "",
    correo: usuarioActual.correo || "",
    telefono: usuarioActual.telefono || "",
    direccion: usuarioActual.direccion || "",
    carrera: usuarioActual.carrera || "Ingeniería en Software",
    clave: usuarioActual.clave || "",
  });

  const guardarCambios = (e) => {
    e.preventDefault();

    const usuariosActualizados = usuarios.map((u) =>
      u.id === usuarioActivo.id ? { ...u, ...form } : u
    );

    const usuarioActualizado = {
      ...usuarioActivo,
      ...form,
    };

    localStorage.setItem("usuariosSistema", JSON.stringify(usuariosActualizados));
    localStorage.setItem("usuarioActivo", JSON.stringify(usuarioActualizado));

    alert("Perfil actualizado correctamente");
  };

  return (
    <div className="perfil-page">
      <section className="perfil-header">
        <div>
          <p>Cuenta personal</p>
          <h1>Mi perfil</h1>
          <span>Actualiza tu información personal y académica.</span>
        </div>
      </section>

      <section className="perfil-card">
        <div className="perfil-avatar">
          {form.nombre[0]}
          {form.apellido[0]}
        </div>

        <form onSubmit={guardarCambios} className="perfil-form">
          <input
            type="text"
            placeholder="Nombre"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="Apellido"
            value={form.apellido}
            onChange={(e) => setForm({ ...form, apellido: e.target.value })}
            required
          />

          <input
            type="email"
            placeholder="Correo institucional"
            value={form.correo}
            onChange={(e) => setForm({ ...form, correo: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="Teléfono"
            value={form.telefono}
            onChange={(e) => setForm({ ...form, telefono: e.target.value })}
          />

          <input
            type="text"
            placeholder="Dirección"
            value={form.direccion}
            onChange={(e) => setForm({ ...form, direccion: e.target.value })}
          />

          <input
            type="text"
            placeholder="Carrera"
            value={form.carrera}
            onChange={(e) => setForm({ ...form, carrera: e.target.value })}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={form.clave}
            onChange={(e) => setForm({ ...form, clave: e.target.value })}
            required
          />

          <button type="submit">Guardar cambios</button>
        </form>
      </section>
    </div>
  );
}

export default Perfil;