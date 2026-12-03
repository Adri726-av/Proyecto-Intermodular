# API del asignador de mazos

Hemos hecho el backend con Node, Express y MySQL. Todo va en JSON y las rutas empiezan por /api.

## Rutas del Sprint 2

La entidad principal es el mazo. De momento las rutas no piden token, eso lo haremos en el Sprint 3.

- GET /api/estado: comprueba que el servidor funciona.
- GET /api/admin/mazos: lista todos los mazos, también los dados de baja. Se puede filtrar con ?id_formato=1.
- GET /api/admin/mazos/:id: devuelve un mazo. Si no existe, 404.
- POST /api/admin/mazos: crea un mazo y devuelve 201. Si los datos no valen, 400. Si el nombre ya existe en ese formato, 409.
- PUT /api/admin/mazos/:id: cambia solo los campos que le mandemos. Puede dar 400, 404 o 409.
- DELETE /api/admin/mazos/:id: da de baja el mazo (activo = false), no lo borra de la base de datos. Si no existe, 404.

Cuando algo falla siempre devuelve esto:

```json
{ "error": "mensaje" }
```

Si falla algo raro del servidor devuelve 500 y no enseña el detalle.

## Reglas de negocio

- RN-005: un mazo necesita nombre, id_formato, colores y estilo. Si tiene enlace, tiene que empezar por http. La comprobamos en POST y PUT y da 400.
- RN-009: no puede haber dos mazos con el mismo nombre en el mismo formato. La comprobamos en POST y PUT y da 409. Es una regla nueva que añadimos en este sprint.
- HU-14: el DELETE solo pone activo = false, así el mazo deja de recomendarse pero no se pierden sus puntuaciones.

También comprobamos que el id_formato exista (400), que el PUT lleve algún campo (400) y que el id de la URL sea un número (si no, 404).

## Ejemplo

POST /api/admin/mazos con este cuerpo:

```json
{
  "nombre": "Tempo Azul-Roja",
  "id_formato": 1,
  "colores": "Azul, Roja",
  "estilo": "Tempo",
  "descripcion": "Mazo rápido con criaturas pequeñas y hechizos instantáneos.",
  "enlace": "https://ejemplo.com/listas/tempo-azul-roja"
}
```

Devuelve 201 con el mazo y su id:

```json
{
  "id_mazo": 7,
  "nombre": "Tempo Azul-Roja",
  "id_formato": 1,
  "colores": "Azul, Roja",
  "estilo": "Tempo",
  "descripcion": "Mazo rápido con criaturas pequeñas y hechizos instantáneos.",
  "enlace": "https://ejemplo.com/listas/tempo-azul-roja",
  "activo": true
}
```

Si faltan campos devuelve 400:

```json
{ "error": "Los campos nombre, id_formato, colores y estilo son obligatorios (RN-005)" }
```

Si el nombre ya existe en ese formato devuelve 409:

```json
{ "error": "Ya existe un mazo con ese nombre en ese formato (RN-009)" }
```

PUT /api/admin/mazos/7 con `{ "estilo": "Tempo rápido" }` devuelve el mazo con el estilo cambiado. DELETE /api/admin/mazos/7 devuelve el mazo con `"activo": false`.

## Lo que falta

Estas rutas las dejamos para más adelante: formatos, preguntas con sus respuestas, puntuaciones de cada respuesta, la recomendación (POST /api/recomendaciones) y ver un mazo desde la parte pública (GET /api/mazos/:id).

Ojo con borrar respuestas: el schema.sql no tiene ON DELETE CASCADE en la tabla puntuacion, así que habrá que añadirlo o borrar antes las puntuaciones.
