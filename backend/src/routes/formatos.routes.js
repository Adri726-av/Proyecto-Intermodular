const express = require('express');
const ctrl = require('../controllers/formatos.controller');
const { verificarToken, soloRol } = require('../middlewares/auth');

const router = express.Router();

router.get('/', ctrl.listar);
router.get('/:id', ctrl.obtener);
router.post('/', verificarToken, soloRol('admin'), ctrl.crear);
router.put('/:id', verificarToken, soloRol('admin'), ctrl.modificar);
router.delete('/:id', verificarToken, soloRol('admin'), ctrl.borrar);

module.exports = router;
