const express = require('express');
const ctrl = require('../controllers/mazos.controller');

const router = express.Router();

router.get('/', ctrl.listar);
router.get('/:id', ctrl.obtener);
router.post('/', ctrl.crear);
router.put('/:id', ctrl.modificar);
router.delete('/:id', ctrl.borrar);

module.exports = router;
