const { validarInsumo } = require('../domain/insumo');
const repo = require('../persistence/insumoRepo');

function errorHttp(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

async function crearInsumo(datos) {
  const errores = validarInsumo(datos);
  if (errores.length > 0) {
    throw errorHttp(400, errores.join('. '));
  }

  return await repo.crear({
    nombre: datos.nombre.trim(),
    stock: datos.stock,
    stockMinimo: datos.stockMinimo ?? 0,
    unidad: datos.unidad.trim()
  });
}

async function listarInsumos() {
  return await repo.listar();
}

async function obtenerInsumo(id) {
  const insumo = await repo.buscarPorId(id);
  if (!insumo) {
    throw errorHttp(404, 'Insumo no encontrado');
  }

  return insumo;
}

async function actualizarInsumo(id, datos) {
  const errores = validarInsumo(datos);
  if (errores.length > 0) {
    throw errorHttp(400, errores.join('. '));
  }

  const actualizado = await repo.actualizar(id, {
    nombre: datos.nombre.trim(),
    stock: datos.stock,
    stockMinimo: datos.stockMinimo ?? 0,
    unidad: datos.unidad.trim()
  });

  if (!actualizado) {
    throw errorHttp(404, 'Insumo no encontrado');
  }

  return actualizado;
}

async function eliminarInsumo(id) {
  const eliminado = await repo.eliminar(id);
  if (!eliminado) {
    throw errorHttp(404, 'Insumo no encontrado');
  }
  return eliminado;
}

module.exports = { crearInsumo, listarInsumos, obtenerInsumo, actualizarInsumo, eliminarInsumo };
