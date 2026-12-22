Frontend

HTML, CSS y JavaScript sin frameworks.

componentes: el catalogo de componentes del Sprint 1 (botones, opciones, etiquetas, avisos, progreso, tarjetas y barra de navegacion) con su hoja de estilos.
css/paginas.css: estilos de las pantallas que no estan en el catalogo (formulario y maquetacion).
js/config.js: la direccion de la API, en una sola constante. Si cambia, se cambia solo ahi.
login.html y js/login.js: pantalla de inicio de sesion. Manda el email y la contraseña a la API, guarda el token en sessionStorage y enseña el mensaje de error de la API si falla.
mazos.html y js/mazos.js: listado de mazos activos con su formato, que pide a GET /api/mazos con el token. Si no hay token o ha caducado, vuelve al login. Tiene boton para cerrar sesion.

Como abrirlo

Con el backend arrancado, se abre login.html con Live Server en http://127.0.0.1:5500/login.html. Esa direccion tiene que ser igual que FRONTEND_URL del .env, porque la API solo deja llamar desde ahi.