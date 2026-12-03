Backend: API del Asignador de mazos de Magic

API hecha con Node.js, Express y MySQL (paquete mysql2).

Puesta en marcha

Primero hay que crear la base de datos y cargar los datos de prueba (esta explicado en database/readme.md).

Despues se copia el archivo .env.example a .env en la raiz del repositorio y se rellenan DB_USER y DB_PASSWORD. DB_NAME es mazos_db.

Para instalar y arrancar:

    cd backend
    npm install
    npm run dev

Para comprobar que funciona se abre http://localhost:3000/api/estado y tiene que devolver { "ok": true }.

El .env no se sube a GitHub. Solo se sube el .env.example con los nombres de las variables.

Estructura de la carpeta src

routes: une cada metodo y URL con una funcion del controlador.
controllers: lee la peticion, llama al servicio y responde con el codigo HTTP.
services: reglas de negocio y validaciones.
repositories: consultas SQL, siempre con ? y nunca pegando texto.

Ademas, app.js crea Express y registra las rutas, db.js crea la conexion a MySQL e index.js arranca el servidor.

Rutas del Sprint 2 (entidad principal: mazo)

GET /api/estado
GET /api/admin/mazos (filtro opcional ?id_formato=)
GET /api/admin/mazos/:id
POST /api/admin/mazos
PUT /api/admin/mazos/:id
DELETE /api/admin/mazos/:id (da de baja el mazo, activo = false)

Los errores siempre tienen la forma { "error": "mensaje" }. El detalle esta en docs/api.md.

Pruebas

La coleccion de Thunder Client esta en docs/pruebas. Antes de ejecutarla con Run All hay que volver a cargar database/datos_prueba.sql para que los id sean siempre los mismos.
