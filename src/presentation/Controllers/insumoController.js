const service = require('../../application/insumoService');

async function crear(req, res) {
  try {
    const item = await service.crearInsumo(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function listar(req, res) {
  try {
    const items = await service.listarInsumos();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function obtener(req, res) {
  try {
    const item = await service.obtenerInsumo(req.params.id);
    res.json(item);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function actualizar(req, res) {
  try {
    const item = await service.actualizarInsumo(req.params.id, req.body);
    res.json(item);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminarInsumo(req.params.id);
    res.json({ mensaje: 'Insumo eliminado' });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

module.exports = { crear, listar, obtener, actualizar, eliminar };
