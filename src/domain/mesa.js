const ESTADOS_VALIDOS = ['libre', 'ocupada', 'reservada'];

function validarMesa(datos) {
  const errores = [];

  if (datos.numero === undefined || typeof datos.numero !== 'number' || Number.isNaN(datos.numero) || datos.numero <= 0) {
    errores.push('El número de mesa debe ser mayor a 0');
  }

  if (datos.capacidad === undefined || typeof datos.capacidad !== 'number' || Number.isNaN(datos.capacidad) || datos.capacidad <= 0) {
    errores.push('La capacidad debe ser mayor a 0');
  }

  if (datos.estado !== undefined && !ESTADOS_VALIDOS.includes(datos.estado)) {
    errores.push('Estado no válido (usa: libre, ocupada o reservada)');
  }

  return errores;
}

module.exports = { validarMesa };