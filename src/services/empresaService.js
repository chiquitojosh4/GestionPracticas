import empresasBase from "../data/empresas.json";
import { obtenerDatos, guardarDatos } from "./storageService";

const CLAVE = "empresasSistema";

export function obtenerEmpresas() {
  return obtenerDatos(CLAVE, empresasBase);
}

export function guardarEmpresas(empresas) {
  guardarDatos(CLAVE, empresas);
}