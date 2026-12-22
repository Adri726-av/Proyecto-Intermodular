const pool = require('../db');

async function buscarPorEmail(email) {
  const [filas] = await pool.query('SELECT * FROM usuario WHERE email = ?', [email]);
  return filas[0];
}

async function buscarPorId(id) {
  const [filas] = await pool.query('SELECT id_usuario, nombre, email, rol FROM usuario WHERE id_usuario = ?', [id]);
  return filas[0];
}

async function insertar(usuario) {
  const [resultado] = await pool.query(
    'INSERT INTO usuario (nombre, email, password_hash, rol) VALUES (?, ?, ?, ?)',
    [usuario.nombre, usuario.email, usuario.password_hash, usuario.rol]);
  return resultado.insertId;
}

module.exports = { buscarPorEmail, buscarPorId, insertar };
