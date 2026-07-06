import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { buscarUsuarioPorCorreo } from "../../services/usuarioService";
import fondo from "../../assets/images/uleam.jpg";
import "./Login.css";

function Login() {
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const navigate = useNavigate();

  const iniciarSesion = (e) => {
    e.preventDefault();

    const usuarioEncontrado = buscarUsuarioPorCorreo(correo, clave);

    if (!usuarioEncontrado) {
      alert("Correo o contraseña incorrectos");
      return;
    }

    localStorage.setItem("usuarioActivo", JSON.stringify(usuarioEncontrado));

    if (usuarioEncontrado.rol === "estudiante") navigate("/estudiante");
    if (usuarioEncontrado.rol === "docente") navigate("/docente");
    if (usuarioEncontrado.rol === "administrador") navigate("/administrador");
  };

  return (
    <main
      className="login-page"
      style={{ backgroundImage: `url(${fondo})` }}
    >
      <form className="login-card" onSubmit={iniciarSesion}>
        <h1>Uleam Academy</h1>

        <p>
          Sistema de Gestión de Prácticas Preprofesionales
          <br />
          Universidad Laica Eloy Alfaro de Manabí
        </p>

        <input
          type="email"
          placeholder="Correo institucional"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          required
        />

        <button type="submit">Iniciar sesión</button>

        <span>Utilice su correo institucional ULEAM para acceder.</span>
      </form>
    </main>
  );
}

export default Login;