import usuariosBase from "../data/usuarios.json";
import { obtenerDatos, guardarDatos } from "./storageService";

const CLAVE = "usuariosSistema";

export function obtenerUsuarios() {
  return obtenerDatos(CLAVE, usuariosBase);
}

export function guardarUsuarios(usuarios) {
  guardarDatos(CLAVE, usuarios);
}

export function buscarUsuarioPorCorreo(correo, clave) {
  const usuarios = obtenerUsuarios();

  return usuarios.find(
    (u) =>
      u.correo.toLowerCase().trim() === correo.toLowerCase().trim() &&
      u.clave === clave
  );
}