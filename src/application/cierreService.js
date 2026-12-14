const cierreRepo = require('../persistence/cierreRepo');
const comandaRepo = require('../persistence/comandaRepo');

function errorHttp(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function fechaActual() {
  return new Date().toISOString().slice(0, 10);
}

async function crearCierre(datos) {
  const fecha = datos.fecha || fechaActual();
  const cierreExistente = await cierreRepo.buscarPorFecha(fecha);
  if (cierreExistente) {
    throw errorHttp(409, `Ya existe un cierre para la fecha ${fecha}`);
  }
  const comandas = await comandaRepo.listar();
  const ventas = comandas.filter((comanda) => comanda.estado === 'pagada' && new Date(comanda.createdAt).toISOString().slice(0, 10) === fecha);

  return await cierreRepo.crear({
    fecha,
    totalVentas: ventas.reduce((total, comanda) => total + comanda.total, 0),
    cantidadComandas: ventas.length
  });
}

async function sincronizarCierre(id) {
  const cierre = await cierreRepo.buscarPorId(id);
  if (!cierre) {
    throw errorHttp(404, 'Cierre no encontrado');
  }

  const servidor = process.env.SERVIDOR_CENTRAL_URL;
  if (!servidor) {
    await cierreRepo.actualizar(id, { estadoSincronizacion: 'pendiente', intentosSincronizacion: cierre.intentosSincronizacion + 1, ultimoError: 'SERVIDOR_CENTRAL_URL no está configurado' });
    throw errorHttp(503, 'No existe conexión configurada con el servidor central');
  }

  try {
    const respuesta = await fetch(`${servidor.replace(/\/$/, '')}/api/cierres`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fecha: cierre.fecha, totalVentas: cierre.totalVentas, cantidadComandas: cierre.cantidadComandas })
    });

    if (!respuesta.ok) {
      throw new Error(`El servidor central respondió ${respuesta.status}`);
    }

    return await cierreRepo.actualizar(id, { estadoSincronizacion: 'sincronizado', intentosSincronizacion: cierre.intentosSincronizacion + 1, ultimoError: null });
  } catch (err) {
    await cierreRepo.actualizar(id, { estadoSincronizacion: 'error', intentosSincronizacion: cierre.intentosSincronizacion + 1, ultimoError: err.message });
    throw errorHttp(503, 'No fue posible sincronizar el cierre; quedó pendiente para reintento');
  }
}

module.exports = { crearCierre, sincronizarCierre };
