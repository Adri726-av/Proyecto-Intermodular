const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '..', '.env') });
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

async function cargarUsuarios(conexion) {
  const password_hash = await bcrypt.hash('Prueba1234', 10);
  await conexion.query('DELETE FROM usuario');
  await conexion.query('ALTER TABLE usuario AUTO_INCREMENT = 1');
  await conexion.query(
    'INSERT INTO usuario (nombre, email, password_hash, rol) VALUES (?, ?, ?, ?), (?, ?, ?, ?)',
    ['Ana Usuario', 'ana@asignador.es', password_hash, 'usuario', 'Admin', 'admin@asignador.es', password_hash, 'admin']);
}

async function main() {
  const conexion = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    multipleStatements: true
  });
  const archivo = path.join(__dirname, '..', '..', 'database', 'datos_prueba.sql');
  await conexion.query(fs.readFileSync(archivo, 'utf8'));
  await cargarUsuarios(conexion);
  await conexion.end();
  console.log('Datos de prueba cargados');
}

main().catch(function (error) {
  console.log('No se han podido cargar los datos:', error.message);
  process.exit(1);
});
