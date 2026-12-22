const express = require('express');
const ctrl = require('../controllers/auth.controller');
const { verificarToken } = require('../middlewares/auth');

const router = express.Router();

router.post('/registro', ctrl.registro);
router.post('/login', ctrl.login);
router.get('/yo', verificarToken, ctrl.yo);

module.exports = router;
