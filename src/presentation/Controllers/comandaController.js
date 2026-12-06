const service = require('../../application/comandaService');

async function crear(req, res) {
  try {
    const comanda = await service.crearComanda(req.body);
    res.status(201).json(comanda);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function listar(req, res) {
  try {
    const comandas = await service.listarComandas();
    res.json(comandas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function obtener(req, res) {
  try {
    const comanda = await service.obtenerComanda(req.params.id);
    res.json(comanda);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function actualizar(req, res) {
  try {
    const comanda = await service.actualizarComanda(req.params.id, req.body);
    res.json(comanda);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminarComanda(req.params.id);
    res.json({ mensaje: 'Comanda eliminada' });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

module.exports = { crear, listar, obtener, actualizar, eliminar };
