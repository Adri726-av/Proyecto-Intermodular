const servicio = require('../services/mazos.service');

async function listar(req, res) {
  try {
    const respuesta = await servicio.listar(req.query.id_formato);
    res.status(respuesta.codigo).json(respuesta.datos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function listarActivos(req, res) {
  try {
    const respuesta = await servicio.listarActivos(req.query.id_formato);
    res.status(respuesta.codigo).json(respuesta.datos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function obtener(req, res) {
  try {
    const respuesta = await servicio.obtener(req.params.id);
    res.status(respuesta.codigo).json(respuesta.datos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function crear(req, res) {
  try {
    const respuesta = await servicio.crear(req.body);
    res.status(respuesta.codigo).json(respuesta.datos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function modificar(req, res) {
  try {
    const respuesta = await servicio.modificar(req.params.id, req.body);
    res.status(respuesta.codigo).json(respuesta.datos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function borrar(req, res) {
  try {
    const respuesta = await servicio.borrar(req.params.id);
    res.status(respuesta.codigo).json(respuesta.datos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

module.exports = { listar, listarActivos, obtener, crear, modificar, borrar };
