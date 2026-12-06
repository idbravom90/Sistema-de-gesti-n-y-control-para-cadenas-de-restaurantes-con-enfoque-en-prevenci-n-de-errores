const mongoose = require('mongoose');

function validarId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'ID no válido' });
  }

  next();
}

module.exports = { validarId };
