Backend: API del Asignador de mazos de Magic

API hecha con Node.js, Express y MySQL (paquete mysql2). Los pasos para ponerla en marcha estan en el README de la raiz del repositorio.

Estructura de la carpeta src

routes: une cada metodo y URL con una funcion del controlador y decide que rutas piden sesion o un rol.
controllers: lee la peticion, llama al servicio y responde con el codigo HTTP.
services: reglas de negocio y validaciones.
repositories: consultas SQL, siempre con ? y nunca pegando texto.
middlewares: verificarToken (comprueba el token y da 401) y soloRol (comprueba el rol y da 403).

Ademas, app.js crea Express y registra las rutas, db.js crea la conexion a MySQL, comun.js tiene dos funciones que usan todos los servicios, seed.js carga los datos de prueba e index.js arranca el servidor.

Scripts de package.json

npm start: arranca la API.
npm run dev: arranca la API y la reinicia al guardar.
npm run seed: borra los datos de la base de datos y carga los datos de prueba y los dos usuarios de prueba. Si no existe este script, se añade con:

    npm pkg set scripts.seed="node src/seed.js"

Paquetes que usa

express, dotenv, mysql2, bcrypt (hash de contraseñas), jsonwebtoken (token) y cors (para que el frontend pueda llamar a la API).

Rutas

La lista completa, con quien puede usar cada una y sus errores, esta en docs/api.md. Resumen:

GET /api/estado
POST /api/auth/registro, POST /api/auth/login y GET /api/auth/yo
GET /api/formatos y GET /api/formatos/:id (publicas); POST, PUT y DELETE de /api/formatos (admin)
GET /api/mazos (usuario y admin)
GET, POST, PUT y DELETE de /api/admin/mazos (admin)

Los errores siempre tienen la forma { "error": "mensaje" }.

Pruebas

La coleccion de Thunder Client esta en docs/pruebas. Antes de cada Run All hay que ejecutar npm run seed para que los id sean siempre los mismos.
