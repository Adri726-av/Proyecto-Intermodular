const token = sessionStorage.getItem('token');
const usuario = JSON.parse(sessionStorage.getItem('usuario'));

if (!token) {
  location.href = 'login.html';
} else if (usuario) {
  document.querySelector('#usuario').textContent =
    usuario.nombre;
}

document.querySelector('#cerrar').addEventListener('click', function () {
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('usuario');
});