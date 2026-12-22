# API del asignador de mazos

Backend hecho con Node, Express y MySQL. Todo va en JSON y las rutas empiezan por /api. En el Sprint 3 hemos añadido el inicio de sesion, los roles y los formatos.

## Como funciona la sesion

El usuario se registra o inicia sesion y la API le devuelve un token. El token se manda en todas las peticiones protegidas en la cabecera Authorization, con este formato:

```
Authorization: Bearer eyJhbGciOi...
```

La contraseña nunca se guarda tal cual: se guarda un hash hecho con bcrypt. El token es un JWT que se firma con JWT_SECRET (esta en el .env) y caduca a las 2 horas. Dentro lleva el id del usuario y su rol. Hay dos roles: usuario y admin. Al registrarse siempre se crea con rol usuario; los administradores se crean con el seed o directamente en la base de datos.

Si falta el token o no vale, la API responde 401. Si el token vale pero el rol no tiene permiso, responde 403. El rol tambien se comprueba en la API, no solo en el frontend.

## Quién puede hacer cada cosa

| Acción | Sin sesión | Usuario | Administrador |
|---|---|---|---|
| Registrarse e iniciar sesión | Sí | — | — |
| Ver los formatos | Sí | Sí | Sí |
| Ver los mazos activos con su formato | No (401) | Sí | Sí |
| Ver los datos de la propia sesión | No (401) | Sí | Sí |
| Crear, modificar o borrar formatos | No (401) | No (403) | Sí |
| Administrar los mazos (/api/admin/mazos) | No (401) | No (403) | Sí |

## Autenticación

| Método y ruta | Quién puede | Qué hace | Códigos |
|---|---|---|---|
| POST /api/auth/registro | público | Crea un usuario con rol usuario. Recibe nombre, email y password (mínimo 8 caracteres) | 201, 400, 409 email repetido |
| POST /api/auth/login | público | Recibe email y password y devuelve token y usuario | 200, 400, 401 |
| GET /api/auth/yo | usuario, admin | Datos del usuario del token, sin la contraseña | 200, 401 |

## Formatos

| Método y ruta | Quién puede | Qué hace | Códigos |
|---|---|---|---|
| GET /api/formatos | público | Lista los formatos | 200 |
| GET /api/formatos/:id | público | Devuelve un formato | 200, 400, 404 |
| POST /api/formatos | admin | Crea un formato con nombre y, opcionalmente, descripcion | 201, 400, 401, 403, 409 |
| PUT /api/formatos/:id | admin | Cambia solo los campos enviados | 200, 400, 401, 403, 404, 409 |
| DELETE /api/formatos/:id | admin | Borra el formato si no tiene mazos ni preguntas | 200, 400, 401, 403, 404, 409 |

## Mazos

| Método y ruta | Quién puede | Qué hace | Códigos |
|---|---|---|---|
| GET /api/mazos | usuario, admin | Mazos activos con el nombre de su formato (JOIN). Filtro opcional ?id_formato=1 | 200, 400, 401 |
| GET /api/admin/mazos | admin | Todos los mazos, también los dados de baja. Mismo filtro | 200, 400, 401, 403 |
| GET /api/admin/mazos/:id | admin | Devuelve un mazo | 200, 400, 401, 403, 404 |
| POST /api/admin/mazos | admin | Crea un mazo | 201, 400, 401, 403, 404 formato inexistente, 409 |
| PUT /api/admin/mazos/:id | admin | Cambia solo los campos enviados | 200, 400, 401, 403, 404, 409 |
| DELETE /api/admin/mazos/:id | admin | Da de baja el mazo (activo = false) | 200, 400, 401, 403, 404 |

## Otras rutas

| Método y ruta | Quién puede | Qué hace | Códigos |
|---|---|---|---|
| GET /api/estado | público | Comprueba que el servidor funciona: { "ok": true } | 200 |

## Errores

Cuando algo falla siempre devuelve esto:

```
{ "error": "mensaje" }
```

Si pasa algo raro en el servidor devuelve 500 y no enseña el detalle.

## Reglas de negocio

RN-005: un mazo necesita nombre, id_formato, colores y estilo. Si tiene enlace, tiene que empezar por http. Da 400.

RN-009: no puede haber dos mazos con el mismo nombre en el mismo formato. Da 409.

HU-14: el DELETE de un mazo solo pone activo = false, asi deja de salir en los listados pero no se pierden sus puntuaciones.

## Integridad de los datos

MySQL tambien tiene claves ajenas, pero comprobamos los casos antes para devolver un error claro en lugar de un 500:

Un id que no es un numero (por ejemplo /api/formatos/abc) da 400 con "Identificador no valido".
Crear o cambiar un mazo con un formato que no existe da 404 con "El formato indicado no existe".
Borrar un formato que tiene mazos o preguntas da 409 con "El formato tiene mazos o preguntas asociados".

## Ejemplos

POST /api/auth/login con este cuerpo:

```
{ "email": "ana@asignador.es", "password": "Prueba1234" }
```

Devuelve 200:

```
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "usuario": { "id_usuario": 1, "nombre": "Ana Usuario", "email": "ana@asignador.es", "rol": "usuario" }
}
```

Con la contraseña mal devuelve 401:

```
{ "error": "Email o contraseña incorrectos" }
```

GET /api/admin/mazos sin token devuelve 401:

```
{ "error": "Debes iniciar sesion" }
```

Y con el token de un usuario normal devuelve 403:

```
{ "error": "No tienes permiso" }
```

GET /api/mazos con el token de un usuario devuelve la lista con el formato de cada mazo:

```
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
```

## Lo que falta

Estas rutas las dejamos para los siguientes sprints: preguntas con sus respuestas, puntuaciones de cada respuesta, la recomendacion (POST /api/recomendaciones) y ver un mazo desde la parte publica (GET /api/mazos/:id).

Ojo con borrar respuestas: el schema.sql no tiene ON DELETE CASCADE en la tabla puntuacion, asi que habra que añadirlo o borrar antes las puntuaciones.
