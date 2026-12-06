const service = require('../../application/cierreService');

async function crear(req, res) {
  try {
    const cierre = await service.crearCierre(req.body);
    res.status(201).json(cierre);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function sincronizar(req, res) {
  try {
    const cierre = await service.sincronizarCierre(req.params.id);
    res.json(cierre);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

module.exports = { crear, sincronizar };
