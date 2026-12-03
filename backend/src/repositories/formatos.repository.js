const pool = require('../db');

async function buscarPorId(id) {
  const [filas] = await pool.query('SELECT id_formato, nombre FROM formato WHERE id_formato = ?', [id]);
  return filas[0];
}

module.exports = { buscarPorId };
