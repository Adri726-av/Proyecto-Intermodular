const pool = require('../db');

async function listar(idFormato) {
  let filas;
  if (idFormato) {
    [filas] = await pool.query('SELECT * FROM mazo WHERE id_formato = ? ORDER BY id_mazo', [idFormato]);
  } else {
    [filas] = await pool.query('SELECT * FROM mazo ORDER BY id_mazo');
  }
  filas.forEach(fila => {
    fila.activo = fila.activo === 1;
  });
  return filas;
}

async function listarActivos(idFormato) {
  const sql = 'SELECT m.id_mazo, m.nombre, m.colores, m.estilo, m.descripcion, m.enlace, f.id_formato, f.nombre AS formato '
    + 'FROM mazo m JOIN formato f ON f.id_formato = m.id_formato WHERE m.activo = 1';
  let filas;
  if (idFormato) {
    [filas] = await pool.query(sql + ' AND m.id_formato = ? ORDER BY m.id_mazo', [idFormato]);
  } else {
    [filas] = await pool.query(sql + ' ORDER BY m.id_mazo');
  }
  return filas;
}

async function buscarPorId(id) {
  const [filas] = await pool.query('SELECT * FROM mazo WHERE id_mazo = ?', [id]);
  const mazo = filas[0];
  if (mazo) {
    mazo.activo = mazo.activo === 1;
  }
  return mazo;
}

async function buscarRepetido(nombre, idFormato, idActual) {
  const [filas] = await pool.query(
    'SELECT id_mazo FROM mazo WHERE nombre = ? AND id_formato = ? AND id_mazo <> ?',
    [nombre, idFormato, idActual]);
  return filas[0];
}

async function insertar(mazo) {
  const [resultado] = await pool.query(
    'INSERT INTO mazo (nombre, id_formato, colores, estilo, descripcion, enlace, activo) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [mazo.nombre, mazo.id_formato, mazo.colores, mazo.estilo, mazo.descripcion, mazo.enlace, mazo.activo]);
  return resultado.insertId;
}

async function actualizar(id, mazo) {
  await pool.query(
    'UPDATE mazo SET nombre = ?, id_formato = ?, colores = ?, estilo = ?, descripcion = ?, enlace = ?, activo = ? WHERE id_mazo = ?',
    [mazo.nombre, mazo.id_formato, mazo.colores, mazo.estilo, mazo.descripcion, mazo.enlace, mazo.activo, id]);
}

async function darDeBaja(id) {
  await pool.query('UPDATE mazo SET activo = 0 WHERE id_mazo = ?', [id]);
}

module.exports = { listar, listarActivos, buscarPorId, buscarRepetido, insertar, actualizar, darDeBaja };
