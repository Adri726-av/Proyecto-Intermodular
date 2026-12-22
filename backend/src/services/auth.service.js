const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const repo = require('../repositories/usuarios.repository');
const { error, vacio } = require('../comun');

function validarRegistro(datos) {
  let mensaje = '';
  if (vacio(datos.nombre) || vacio(datos.email) || vacio(datos.password)) {
    mensaje = 'Nombre, email y contraseña son obligatorios';
  } else if (datos.nombre.length > 100 || datos.email.length > 150) {
    mensaje = 'El nombre o el email son demasiado largos';
  } else if (datos.email.indexOf('@') === -1) {
    mensaje = 'El email no es valido';
  } else if (datos.password.length < 8) {
    mensaje = 'La contraseña debe tener al menos 8 caracteres';
  }
  return mensaje;
}

async function registrar(datos) {
  datos = datos || {};
  const mensaje = validarRegistro(datos);
  if (mensaje !== '') {
    return error(400, mensaje);
  }
  const email = datos.email.trim().toLowerCase();
  const existente = await repo.buscarPorEmail(email);
  if (existente) {
    return error(409, 'Ya existe un usuario con ese email');
  }
  const usuario = {
    nombre: datos.nombre.trim(),
    email: email,
    password_hash: await bcrypt.hash(datos.password, 10),
    rol: 'usuario'
  };
  usuario.id_usuario = await repo.insertar(usuario);
  return {
    codigo: 201,
    datos: { id_usuario: usuario.id_usuario, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
  };
}

async function login(datos) {
  datos = datos || {};
  if (vacio(datos.email) || vacio(datos.password)) {
    return error(400, 'Email y contraseña son obligatorios');
  }
  const usuario = await repo.buscarPorEmail(datos.email.trim().toLowerCase());
  let correcto = false;
  if (usuario) {
    correcto = await bcrypt.compare(datos.password, usuario.password_hash);
  }
  if (!correcto) {
    return error(401, 'Email o contraseña incorrectos');
  }
  const token = jwt.sign({ id: usuario.id_usuario, rol: usuario.rol }, process.env.JWT_SECRET, { expiresIn: '2h' });
  return {
    codigo: 200,
    datos: {
      token: token,
      usuario: { id_usuario: usuario.id_usuario, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
    }
  };
}

async function datosDelUsuario(id) {
  const usuario = await repo.buscarPorId(id);
  if (!usuario) {
    return error(401, 'La sesion ya no es valida');
  }
  return { codigo: 200, datos: usuario };
}

module.exports = { registrar, login, datosDelUsuario };
