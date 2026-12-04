const { validarComanda, calcularTotal } = require('../domain/comanda');
const repo = require('../persistence/comandaRepo');

function errorHttp(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function normalizarDatos(datos) {
  const itemsLimpios = datos.items.map((item) => ({
    nombre: item.nombre.trim(),
    cantidad: item.cantidad,
    precio: item.precio
  }));

  return {
    mesa: datos.mesa,
    items: itemsLimpios,
    total: calcularTotal(itemsLimpios),
    estado: datos.estado || 'pendiente'
  };
}

async function crearComanda(datos) {
  const errores = validarComanda(datos);
  if (errores.length > 0) {
    throw errorHttp(400, errores.join('. '));
  }

  return await repo.crear(normalizarDatos(datos));
}

async function listarComandas() {
  return await repo.listar();
}

async function actualizarComanda(id, datos) {
  const errores = validarComanda(datos);
  if (errores.length > 0) {
    throw errorHttp(400, errores.join('. '));
  }

  const actualizada = await repo.actualizar(id, normalizarDatos(datos));
  if (!actualizada) {
    throw errorHttp(404, 'Comanda no encontrada');
  }

  return actualizada;
}

async function eliminarComanda(id) {
  const eliminada = await repo.eliminar(id);
  if (!eliminada) {
    throw errorHttp(404, 'Comanda no encontrada');
  }
  return eliminada;
}

module.exports = { crearComanda, listarComandas, actualizarComanda, eliminarComanda };