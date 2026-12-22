const repo = require('../repositories/mazos.repository');
const formatosRepo = require('../repositories/formatos.repository');
const { error, vacio } = require('../comun');

function validarMazo(mazo) {
  let mensaje = '';
  if (vacio(mazo.nombre) || isNaN(parseInt(mazo.id_formato)) || vacio(mazo.colores) || vacio(mazo.estilo)) {
    mensaje = 'Los campos nombre, id_formato, colores y estilo son obligatorios (RN-005)';
  } else if (mazo.enlace !== null && (typeof mazo.enlace !== 'string' || mazo.enlace.indexOf('http') !== 0)) {
    mensaje = 'El enlace debe empezar por http (RN-005)';
  } else if (typeof mazo.activo !== 'boolean') {
    mensaje = 'El campo activo debe ser true o false';
  }
  return mensaje;
}

async function comprobarFormatoYNombre(mazo, idActual) {
  const formato = await formatosRepo.buscarPorId(mazo.id_formato);
  if (!formato) {
    return error(404, 'El formato indicado no existe');
  }
  const repetido = await repo.buscarRepetido(mazo.nombre, mazo.id_formato, idActual);
  if (repetido) {
    return error(409, 'Ya existe un mazo con ese nombre en ese formato (RN-009)');
  }
  return null;
}

function copiarCampos(mazo, datos) {
  const campos = ['nombre', 'id_formato', 'colores', 'estilo', 'descripcion', 'enlace', 'activo'];
  let hayCambios = false;
  for (let i = 0; i < campos.length; i++) {
    if (datos[campos[i]] !== undefined) {
      mazo[campos[i]] = datos[campos[i]];
      hayCambios = true;
    }
  }
  return hayCambios;
}

async function listar(idFormato) {
  let filtro;
  if (idFormato !== undefined) {
    filtro = parseInt(idFormato);
    if (isNaN(filtro)) {
      return error(400, 'El filtro id_formato debe ser un numero');
    }
  }
  const mazos = await repo.listar(filtro);
  return { codigo: 200, datos: mazos };
}

async function listarActivos(idFormato) {
  let filtro;
  if (idFormato !== undefined) {
    filtro = parseInt(idFormato);
    if (isNaN(filtro)) {
      return error(400, 'El filtro id_formato debe ser un numero');
    }
  }
  const mazos = await repo.listarActivos(filtro);
  return { codigo: 200, datos: mazos };
}

async function obtener(idTexto) {
  const id = parseInt(idTexto);
  if (isNaN(id)) {
    return error(400, 'Identificador no valido');
  }
  const mazo = await repo.buscarPorId(id);
  if (!mazo) {
    return error(404, 'Mazo no encontrado');
  }
  return { codigo: 200, datos: mazo };
}

async function crear(datos) {
  const mazo = { descripcion: null, enlace: null, activo: true };
  copiarCampos(mazo, datos || {});
  const mensaje = validarMazo(mazo);
  if (mensaje !== '') {
    return error(400, mensaje);
  }
  mazo.id_formato = parseInt(mazo.id_formato);
  const problema = await comprobarFormatoYNombre(mazo, 0);
  if (problema) {
    return problema;
  }
  mazo.id_mazo = await repo.insertar(mazo);
  return { codigo: 201, datos: mazo };
}

async function modificar(idTexto, datos) {
  const respuesta = await obtener(idTexto);
  if (respuesta.codigo !== 200) {
    return respuesta;
  }
  const mazo = respuesta.datos;
  if (!copiarCampos(mazo, datos || {})) {
    return error(400, 'No se ha enviado ningun campo para modificar');
  }
  const mensaje = validarMazo(mazo);
  if (mensaje !== '') {
    return error(400, mensaje);
  }
  mazo.id_formato = parseInt(mazo.id_formato);
  const problema = await comprobarFormatoYNombre(mazo, mazo.id_mazo);
  if (problema) {
    return problema;
  }
  await repo.actualizar(mazo.id_mazo, mazo);
  return { codigo: 200, datos: mazo };
}

async function borrar(idTexto) {
  const respuesta = await obtener(idTexto);
  if (respuesta.codigo !== 200) {
    return respuesta;
  }
  const mazo = respuesta.datos;
  await repo.darDeBaja(mazo.id_mazo);
  mazo.activo = false;
  return { codigo: 200, datos: mazo };
}

module.exports = { listar, listarActivos, obtener, crear, modificar, borrar };
