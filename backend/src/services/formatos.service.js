const repo = require('../repositories/formatos.repository');
const { error, vacio } = require('../comun');

function validarFormato(formato) {
  let mensaje = '';
  if (vacio(formato.nombre)) {
    mensaje = 'El nombre del formato es obligatorio';
  } else if (formato.nombre.length > 50) {
    mensaje = 'El nombre del formato no puede tener mas de 50 caracteres';
  } else if (formato.descripcion !== null && typeof formato.descripcion !== 'string') {
    mensaje = 'La descripcion debe ser un texto';
  }
  return mensaje;
}

async function listar() {
  const formatos = await repo.listar();
  return { codigo: 200, datos: formatos };
}

async function obtener(idTexto) {
  const id = parseInt(idTexto);
  if (isNaN(id)) {
    return error(400, 'Identificador no valido');
  }
  const formato = await repo.buscarPorId(id);
  if (!formato) {
    return error(404, 'Formato no encontrado');
  }
  return { codigo: 200, datos: formato };
}

async function crear(datos) {
  datos = datos || {};
  const formato = { nombre: datos.nombre, descripcion: null };
  if (datos.descripcion !== undefined) {
    formato.descripcion = datos.descripcion;
  }
  const mensaje = validarFormato(formato);
  if (mensaje !== '') {
    return error(400, mensaje);
  }
  formato.nombre = formato.nombre.trim();
  const repetido = await repo.buscarRepetido(formato.nombre, 0);
  if (repetido) {
    return error(409, 'Ya existe un formato con ese nombre');
  }
  formato.id_formato = await repo.insertar(formato);
  return { codigo: 201, datos: formato };
}

async function modificar(idTexto, datos) {
  const respuesta = await obtener(idTexto);
  if (respuesta.codigo !== 200) {
    return respuesta;
  }
  datos = datos || {};
  const formato = respuesta.datos;
  if (datos.nombre === undefined && datos.descripcion === undefined) {
    return error(400, 'No se ha enviado ningun campo para modificar');
  }
  if (datos.nombre !== undefined) {
    formato.nombre = datos.nombre;
  }
  if (datos.descripcion !== undefined) {
    formato.descripcion = datos.descripcion;
  }
  const mensaje = validarFormato(formato);
  if (mensaje !== '') {
    return error(400, mensaje);
  }
  formato.nombre = formato.nombre.trim();
  const repetido = await repo.buscarRepetido(formato.nombre, formato.id_formato);
  if (repetido) {
    return error(409, 'Ya existe un formato con ese nombre');
  }
  await repo.actualizar(formato.id_formato, formato);
  return { codigo: 200, datos: formato };
}

async function borrar(idTexto) {
  const respuesta = await obtener(idTexto);
  if (respuesta.codigo !== 200) {
    return respuesta;
  }
  const formato = respuesta.datos;
  const relacionados = await repo.contarRelacionados(formato.id_formato);
  if (relacionados > 0) {
    return error(409, 'El formato tiene mazos o preguntas asociados');
  }
  await repo.borrar(formato.id_formato);
  return { codigo: 200, datos: formato };
}

module.exports = { listar, obtener, crear, modificar, borrar };
