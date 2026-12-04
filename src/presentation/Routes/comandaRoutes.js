const express = require('express');
const mongoose = require('mongoose');
const controller = require('../Controllers/comandaController');

const router = express.Router();

function validarId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'ID no válido' });
  }
  next();
}

router.post('/', controller.crear);
router.get('/', controller.listar);
router.put('/:id', validarId, controller.actualizar);
router.delete('/:id', validarId, controller.eliminar);

module.exports = router;