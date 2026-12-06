const service = require('../../application/mesaService');

async function crear(req, res) {
  try {
    const mesa = await service.crearMesa(req.body);
    res.status(201).json(mesa);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function listar(req, res) {
  try {
    const mesas = await service.listarMesas();
    res.json(mesas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function obtener(req, res) {
  try {
    const mesa = await service.obtenerMesa(req.params.id);
    res.json(mesa);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function actualizar(req, res) {
  try {
    const mesa = await service.actualizarMesa(req.params.id, req.body);
    res.json(mesa);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminarMesa(req.params.id);
    res.json({ mensaje: 'Mesa eliminada' });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

module.exports = { crear, listar, obtener, actualizar, eliminar };
