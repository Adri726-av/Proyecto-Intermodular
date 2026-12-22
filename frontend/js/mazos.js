const token = sessionStorage.getItem('token');
const lista = document.querySelector('#lista');
const aviso = document.querySelector('#error');

function cerrarSesion() {
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('usuario');
  location.href = 'login.html';
}

function mostrarError(mensaje) {
  aviso.textContent = mensaje;
  aviso.hidden = false;
}

function crearElemento(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  elemento.className = clase;
  elemento.textContent = texto;
  return elemento;
}

function claseMana(color) {
  let clase = '';
  if (color === 'Azul') {
    clase = 'mana--azul';
  } else if (color === 'Verde') {
    clase = 'mana--verde';
  } else if (color === 'Rojo') {
    clase = 'mana--rojo';
  } else if (color === 'Negro') {
    clase = 'mana--morado';
  } else if (color === 'Blanco') {
    clase = 'mana--blanco';
  }
  return clase;
}

function crearCirculos(colores) {
  const contenedor = document.createElement('div');
  contenedor.className = 'colores';
  const nombres = colores.split(', ');
  for (let i = 0; i < nombres.length; i++) {
    contenedor.appendChild(crearElemento('span', 'mana ' + claseMana(nombres[i]), ''));
  }
  return contenedor;
}

function crearTarjeta(mazo) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'tarjeta';
  tarjeta.appendChild(crearCirculos(mazo.colores));
  tarjeta.appendChild(crearElemento('h2', 'tarjeta__titulo', mazo.nombre));
  tarjeta.appendChild(crearElemento('span', 'etiqueta', mazo.formato));
  tarjeta.appendChild(crearElemento('p', 'tarjeta__detalle', 'Estilo ' + mazo.estilo));
  if (mazo.descripcion) {
    tarjeta.appendChild(crearElemento('p', 'tarjeta__texto', mazo.descripcion));
  }
  if (mazo.enlace) {
    const enlace = crearElemento('a', 'boton boton--secundario', 'Ver lista de cartas');
    enlace.href = mazo.enlace;
    enlace.target = '_blank';
    tarjeta.appendChild(enlace);
  }
  return tarjeta;
}

async function cargarMazos() {
  try {
    const respuesta = await fetch(API + '/mazos', {
      headers: { Authorization: 'Bearer ' + token }
    });
    if (respuesta.status === 401) {
      cerrarSesion();
      return;
    }
    const mazos = await respuesta.json();
    if (!respuesta.ok) {
      mostrarError(mazos.error);
      return;
    }
    for (let i = 0; i < mazos.length; i++) {
      lista.appendChild(crearTarjeta(mazos[i]));
    }
  } catch (error) {
    mostrarError('No se puede conectar con el servidor');
  }
}

function mostrarUsuario() {
  const usuario = JSON.parse(sessionStorage.getItem('usuario'));
  if (usuario) {
    document.querySelector('#usuario').textContent = usuario.nombre + ' (' + usuario.rol + ')';
  }
}

document.querySelector('#cerrar').addEventListener('click', function (evento) {
  evento.preventDefault();
  cerrarSesion();
});

if (token) {
  mostrarUsuario();
  cargarMazos();
} else {
  location.href = 'login.html';
}
