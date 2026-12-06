const express = require('express');
const controller = require('../Controllers/cierreController');
const { validarId } = require('../middlewares/validarId');

const router = express.Router();

router.post('/', controller.crear);
router.post('/:id/sincronizar', validarId, controller.sincronizar);

module.exports = router;
