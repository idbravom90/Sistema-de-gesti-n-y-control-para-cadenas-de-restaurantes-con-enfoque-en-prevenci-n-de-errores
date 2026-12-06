const { validarMesa } = require('../domain/mesa');
const repo = require('../persistence/mesaRepo');

function errorHttp(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

async function crearMesa(datos) {
  const errores = validarMesa(datos);
  if (errores.length > 0) {
    throw errorHttp(400, errores.join('. '));
  }

  try {
    return await repo.crear({
      numero: datos.numero,
      capacidad: datos.capacidad,
      estado: datos.estado || 'libre'
    });
  } catch (err) {
    if (err.code === 11000) {
      throw errorHttp(400, 'Ya existe una mesa con ese número');
    }
    throw err;
  }
}

async function listarMesas() {
  return await repo.listar();
}

async function obtenerMesa(id) {
  const mesa = await repo.buscarPorId(id);
  if (!mesa) {
    throw errorHttp(404, 'Mesa no encontrada');
  }

  return mesa;
}

async function actualizarMesa(id, datos) {
  const errores = validarMesa(datos);
  if (errores.length > 0) {
    throw errorHttp(400, errores.join('. '));
  }

  try {
    const actualizada = await repo.actualizar(id, {
      numero: datos.numero,
      capacidad: datos.capacidad,
      estado: datos.estado || 'libre'
    });

    if (!actualizada) {
      throw errorHttp(404, 'Mesa no encontrada');
    }

    return actualizada;
  } catch (err) {
    if (err.code === 11000) {
      throw errorHttp(400, 'Ya existe una mesa con ese número');
    }
    throw err;
  }
}

async function eliminarMesa(id) {
  const eliminada = await repo.eliminar(id);
  if (!eliminada) {
    throw errorHttp(404, 'Mesa no encontrada');
  }
  return eliminada;
}

module.exports = { crearMesa, listarMesas, obtenerMesa, actualizarMesa, eliminarMesa };
