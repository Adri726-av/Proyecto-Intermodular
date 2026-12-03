Base de datos

La base de datos MySQL del proyecto se llama mazos_db.

schema.sql: crea la base de datos y las tablas formato, pregunta, respuesta, mazo y puntuacion.
datos_prueba.sql: borra los datos y carga 2 formatos, 6 mazos, 6 preguntas, 17 respuestas y 26 puntuaciones.

Como cargarlos

Desde la terminal:

    mysql -u root -p < database/schema.sql
    mysql -u root -p mazos_db < database/datos_prueba.sql

O desde MySQL Workbench: se abre cada archivo y se ejecuta, primero schema.sql y despues datos_prueba.sql.

datos_prueba.sql se puede ejecutar todas las veces que haga falta para volver a dejar los datos como al principio. Incluye un mazo dado de baja y una pregunta inactiva para probar que no se muestran.
