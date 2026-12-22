const formulario = document.querySelector('#form-login');
const aviso = document.querySelector('#error');

function mostrarError(mensaje) {
  aviso.textContent = mensaje;
  aviso.hidden = false;
}

async function iniciarSesion(evento) {
  evento.preventDefault();
  aviso.hidden = true;
  const datos = { email: formulario.email.value, password: formulario.password.value };
  try {
    const respuesta = await fetch(API + '/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    const json = await respuesta.json();
    if (!respuesta.ok) {
      mostrarError(json.error);
    } else {
      sessionStorage.setItem('token', json.token);
      sessionStorage.setItem('usuario', JSON.stringify(json.usuario));
      location.href = 'inicio.html';
    }
  } catch (error) {
    mostrarError('No se puede conectar con el servidor');
  }
}

formulario.addEventListener('submit', iniciarSesion);
