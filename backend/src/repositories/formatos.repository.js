const pool = require('../db');

async function listar() {
  const [filas] = await pool.query('SELECT id_formato, nombre, descripcion FROM formato ORDER BY id_formato');
  return filas;
}

async function buscarPorId(id) {
  const [filas] = await pool.query('SELECT id_formato, nombre, descripcion FROM formato WHERE id_formato = ?', [id]);
  return filas[0];
}

async function buscarRepetido(nombre, idActual) {
  const [filas] = await pool.query('SELECT id_formato FROM formato WHERE nombre = ? AND id_formato <> ?', [nombre, idActual]);
  return filas[0];
}

async function contarRelacionados(id) {
  const [mazos] = await pool.query('SELECT COUNT(*) AS total FROM mazo WHERE id_formato = ?', [id]);
  const [preguntas] = await pool.query('SELECT COUNT(*) AS total FROM pregunta WHERE id_formato = ?', [id]);
  return Number(mazos[0].total) + Number(preguntas[0].total);
}

async function insertar(formato) {
  const [resultado] = await pool.query('INSERT INTO formato (nombre, descripcion) VALUES (?, ?)', [formato.nombre, formato.descripcion]);
  return resultado.insertId;
}

async function actualizar(id, formato) {
  await pool.query('UPDATE formato SET nombre = ?, descripcion = ? WHERE id_formato = ?', [formato.nombre, formato.descripcion, id]);
}

async function borrar(id) {
  await pool.query('DELETE FROM formato WHERE id_formato = ?', [id]);
}

module.exports = { listar, buscarPorId, buscarRepetido, contarRelacionados, insertar, actualizar, borrar };
