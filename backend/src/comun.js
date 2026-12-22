function error(codigo, mensaje) {
  return { codigo: codigo, datos: { error: mensaje } };
}

function vacio(texto) {
  return typeof texto !== 'string' || texto.trim() === '';
}

module.exports = { error, vacio };
