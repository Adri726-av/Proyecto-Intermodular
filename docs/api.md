API del asignador de mazos

Backend hecho con Node, Express y MySQL. Todo va en JSON y las rutas empiezan por /api. En el Sprint 3 hemos añadido el inicio de sesion, los roles y los formatos.

Como funciona la sesion

El usuario se registra o inicia sesion y la API le devuelve un token. El token se manda en todas las peticiones protegidas en la cabecera Authorization, con este formato:

    Authorization: Bearer eyJhbGciOi...

La contraseña nunca se guarda tal cual: se guarda un hash hecho con bcrypt. El token es un JWT que se firma con JWT_SECRET (esta en el .env) y caduca a las 2 horas. Dentro lleva el id del usuario y su rol. Hay dos roles: usuario y admin. Al registrarse siempre se crea con rol usuario; los administradores se crean con el seed o directamente en la base de datos.

Si falta el token o no vale, la API responde 401. Si el token vale pero el rol no tiene permiso, responde 403. El rol tambien se comprueba en la API, no solo en el frontend.

Quien puede hacer cada cosa

Registrarse e iniciar sesion. Sin sesion: si. Usuario: no hace falta. Administrador: no hace falta.
Ver los formatos. Sin sesion: si. Usuario: si. Administrador: si.
Ver los mazos activos con su formato. Sin sesion: no (401). Usuario: si. Administrador: si.
Ver los datos de la propia sesion. Sin sesion: no (401). Usuario: si. Administrador: si.
Crear, modificar o borrar formatos. Sin sesion: no (401). Usuario: no (403). Administrador: si.
Administrar los mazos (todo lo de /api/admin/mazos). Sin sesion: no (401). Usuario: no (403). Administrador: si.

Rutas de autenticacion

POST /api/auth/registro. Quien puede: cualquiera. Crea un usuario con rol usuario. Recibe nombre, email y password (minimo 8 caracteres). Respuestas: 201 con el usuario, 400 si faltan datos o no valen, 409 si el email ya existe.
POST /api/auth/login. Quien puede: cualquiera. Recibe email y password y devuelve el token y los datos del usuario. Respuestas: 200, 400 si faltan datos, 401 si el email o la contraseña no son correctos (el mensaje es el mismo en los dos casos).
GET /api/auth/yo. Quien puede: usuario y admin. Devuelve los datos del usuario del token, sin la contraseña. Respuestas: 200, 401.

Rutas de formatos

GET /api/formatos. Quien puede: cualquiera. Lista los formatos. Respuestas: 200.
GET /api/formatos/:id. Quien puede: cualquiera. Respuestas: 200, 400 si el id no es un numero, 404 si no existe.
POST /api/formatos. Quien puede: admin. Crea un formato con nombre y, si se quiere, descripcion. Respuestas: 201, 400, 401, 403, 409 si ya existe un formato con ese nombre.
PUT /api/formatos/:id. Quien puede: admin. Cambia solo los campos que se manden. Respuestas: 200, 400, 401, 403, 404, 409.
DELETE /api/formatos/:id. Quien puede: admin. Borra el formato, pero solo si no tiene mazos ni preguntas. Respuestas: 200, 400, 401, 403, 404, 409 si tiene mazos o preguntas asociados.

Rutas de mazos

GET /api/mazos. Quien puede: usuario y admin. Lista los mazos activos y, en cada uno, el nombre de su formato (une las tablas mazo y formato con un JOIN). Se puede filtrar con ?id_formato=1. Respuestas: 200, 400 si el filtro no es un numero, 401.
GET /api/admin/mazos. Quien puede: admin. Lista todos los mazos, tambien los dados de baja. Respuestas: 200, 400, 401, 403.
GET /api/admin/mazos/:id. Quien puede: admin. Respuestas: 200, 400 si el id no es un numero, 401, 403, 404.
POST /api/admin/mazos. Quien puede: admin. Crea un mazo. Respuestas: 201, 400, 401, 403, 404 si el formato no existe, 409 si el nombre ya existe en ese formato.
PUT /api/admin/mazos/:id. Quien puede: admin. Cambia solo los campos que se manden. Respuestas: 200, 400, 401, 403, 404, 409.
DELETE /api/admin/mazos/:id. Quien puede: admin. Da de baja el mazo (activo = false), no lo borra. Respuestas: 200, 400, 401, 403, 404.

Otras rutas

GET /api/estado. Quien puede: cualquiera. Comprueba que el servidor funciona y devuelve { "ok": true }.

Cuando algo falla siempre devuelve esto:

    { "error": "mensaje" }

Si pasa algo raro en el servidor devuelve 500 y no enseña el detalle.

Reglas de negocio

RN-005: un mazo necesita nombre, id_formato, colores y estilo. Si tiene enlace, tiene que empezar por http. Da 400.

RN-009: no puede haber dos mazos con el mismo nombre en el mismo formato. Da 409.

HU-14: el DELETE de un mazo solo pone activo = false, asi deja de salir en los listados pero no se pierden sus puntuaciones.

Integridad de los datos

MySQL tambien tiene claves ajenas, pero comprobamos los casos antes para devolver un error claro en lugar de un 500:

Un id que no es un numero (por ejemplo /api/formatos/abc) da 400 con "Identificador no valido".
Crear o cambiar un mazo con un formato que no existe da 404 con "El formato indicado no existe".
Borrar un formato que tiene mazos o preguntas da 409 con "El formato tiene mazos o preguntas asociados".

Ejemplos

POST /api/auth/login con este cuerpo:

    { "email": "ana@asignador.es", "password": "Prueba1234" }

Devuelve 200:

    {
      "token": "eyJhbGciOiJIUzI1NiIs...",
      "usuario": { "id_usuario": 1, "nombre": "Ana Usuario", "email": "ana@asignador.es", "rol": "usuario" }
    }

Con la contraseña mal devuelve 401:

    { "error": "Email o contraseña incorrectos" }

GET /api/admin/mazos sin token devuelve 401:

    { "error": "Debes iniciar sesion" }

Y con el token de un usuario normal devuelve 403:

    { "error": "No tienes permiso" }

GET /api/mazos con el token de un usuario devuelve la lista con el formato de cada mazo:

    [
      {
        "id_mazo": 1,
        "nombre": "Elfos Rampantes",
        "colores": "Verde",
        "estilo": "Ramp",
        "descripcion": "Un mazo de elfos que te da mucho mana pronto...",
        "enlace": "https://ejemplo.com/listas/elfos-rampantes",
        "id_formato": 1,
        "formato": "Commander"
      }
    ]

Lo que falta

Estas rutas las dejamos para los siguientes sprints: preguntas con sus respuestas, puntuaciones de cada respuesta, la recomendacion (POST /api/recomendaciones) y ver un mazo desde la parte publica (GET /api/mazos/:id).

Ojo con borrar respuestas: el schema.sql no tiene ON DELETE CASCADE en la tabla puntuacion, asi que habra que añadirlo o borrar antes las puntuaciones.
