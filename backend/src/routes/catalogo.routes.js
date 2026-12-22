const express = require('express');
const ctrl = require('../controllers/mazos.controller');

const router = express.Router();

router.get('/', ctrl.listarActivos);

module.exports = router;
