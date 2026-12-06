const express = require('express');
const controller = require('../Controllers/comandaController');
const { validarId } = require('../middlewares/validarId');

const router = express.Router();

router.post('/', controller.crear);
router.get('/', controller.listar);
router.get('/:id', validarId, controller.obtener);
router.put('/:id', validarId, controller.actualizar);
router.delete('/:id', validarId, controller.eliminar);

module.exports = router;
