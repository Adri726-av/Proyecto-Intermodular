const servicio = require('../services/auth.service');

async function registro(req, res) {
  try {
    const respuesta = await servicio.registrar(req.body);
    res.status(respuesta.codigo).json(respuesta.datos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function login(req, res) {
  try {
    const respuesta = await servicio.login(req.body);
    res.status(respuesta.codigo).json(respuesta.datos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function yo(req, res) {
  try {
    const respuesta = await servicio.datosDelUsuario(req.usuario.id);
    res.status(respuesta.codigo).json(respuesta.datos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

module.exports = { registro, login, yo };
