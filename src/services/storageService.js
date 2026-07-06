export function obtenerDatos(clave, datosBase = []) {
  const datos = localStorage.getItem(clave);

  if (datos) {
    return JSON.parse(datos);
  }

  localStorage.setItem(clave, JSON.stringify(datosBase));
  return datosBase;
}

export function guardarDatos(clave, datos) {
  localStorage.setItem(clave, JSON.stringify(datos));
}

export function eliminarDatos(clave) {
  localStorage.removeItem(clave);
}