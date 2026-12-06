const { validarComanda, calcularTotal, calcularConsumoInsumos, validarTransicionEstado } = require('../domain/comanda');
const repo = require('../persistence/comandaRepo');
const mesaRepo = require('../persistence/mesaRepo');
const insumoRepo = require('../persistence/insumoRepo');

function errorHttp(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function normalizarDatos(datos, estadoAnterior) {
  const itemsLimpios = datos.items.map((item) => ({
    nombre: item.nombre.trim(),
    cantidad: item.cantidad,
    precio: item.precio,
    insumos: item.insumos.map((insumo) => ({
      insumoId: insumo.insumoId,
      cantidadPorUnidad: insumo.cantidadPorUnidad
    }))
  }));

  return {
    mesa: datos.mesa,
    items: itemsLimpios,
    total: calcularTotal(itemsLimpios),
    estado: datos.estado || estadoAnterior || 'pendiente'
  };
}

async function reservarInsumos(items) {
  const reservas = [];

  for (const consumo of calcularConsumoInsumos(items)) {
    const insumo = await insumoRepo.reservarStock(consumo.insumoId, consumo.cantidad);
    if (!insumo) {
      await Promise.all(reservas.map((reserva) => insumoRepo.devolverStock(reserva.insumoId, reserva.cantidad)));
      throw errorHttp(409, 'Stock insuficiente para registrar la comanda');
    }
    reservas.push(consumo);
  }

  return reservas;
}

async function devolverInsumos(items) {
  await Promise.all(calcularConsumoInsumos(items).map((consumo) => insumoRepo.devolverStock(consumo.insumoId, consumo.cantidad)));
}

function mismoConsumo(itemsActuales, itemsNuevos) {
  const ordenar = (items) => calcularConsumoInsumos(items)
    .sort((a, b) => a.insumoId.localeCompare(b.insumoId));

  return JSON.stringify(ordenar(itemsActuales)) === JSON.stringify(ordenar(itemsNuevos));
}

async function validarMesaDeComanda(numeroMesa) {
  const mesa = await mesaRepo.buscarPorNumero(numeroMesa);
  if (!mesa) {
    throw errorHttp(400, 'La mesa indicada no existe');
  }
}

async function crearComanda(datos) {
  const errores = validarComanda(datos);
  if (errores.length > 0) {
    throw errorHttp(400, errores.join('. '));
  }

  await validarMesaDeComanda(datos.mesa);
  const reservas = await reservarInsumos(datos.items);
  try {
    return await repo.crear(normalizarDatos(datos));
  } catch (err) {
    await Promise.all(reservas.map((reserva) => insumoRepo.devolverStock(reserva.insumoId, reserva.cantidad)));
    throw err;
  }
}

async function listarComandas() {
  return await repo.listar();
}

async function obtenerComanda(id) {
  const comanda = await repo.buscarPorId(id);
  if (!comanda) {
    throw errorHttp(404, 'Comanda no encontrada');
  }

  return comanda;
}

async function actualizarComanda(id, datos) {
  const errores = validarComanda(datos);
  if (errores.length > 0) {
    throw errorHttp(400, errores.join('. '));
  }

  const existente = await repo.buscarPorId(id);
  if (!existente) {
    throw errorHttp(404, 'Comanda no encontrada');
  }

  if (!mismoConsumo(existente.items, datos.items)) {
    throw errorHttp(400, 'No se permite modificar los insumos de una comanda ya registrada');
  }

  const estadoNuevo = datos.estado || existente.estado;
  const errorEstado = validarTransicionEstado(existente.estado, estadoNuevo);
  if (errorEstado) {
    throw errorHttp(400, errorEstado);
  }

  await validarMesaDeComanda(datos.mesa);
  const actualizada = await repo.actualizar(id, normalizarDatos(datos, existente.estado));

  return actualizada;
}

async function eliminarComanda(id) {
  const eliminada = await repo.eliminar(id);
  if (!eliminada) {
    throw errorHttp(404, 'Comanda no encontrada');
  }
  await devolverInsumos(eliminada.items);
  return eliminada;
}

module.exports = { crearComanda, listarComandas, obtenerComanda, actualizarComanda, eliminarComanda };
