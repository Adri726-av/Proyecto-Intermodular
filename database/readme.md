Base de datos

La base de datos MySQL del proyecto se llama mazos_db.

schema.sql: borra la base de datos si ya existia y la crea de nuevo con las tablas formato, pregunta, respuesta, mazo, puntuacion y usuario.
datos_prueba.sql: borra los datos y carga 2 formatos, 6 mazos, 6 preguntas, 17 respuestas y 26 puntuaciones. Incluye un mazo dado de baja y una pregunta inactiva para probar que no se muestran.

La tabla usuario guarda el nombre, el email (no se puede repetir), la contraseña ya cifrada con bcrypt y el rol, que es usuario o admin.

Como cargarlos

Lo mas comodo es crear las tablas una vez y despues cargar los datos con el seed. Desde la raiz del repositorio:

    mysql -u root -p < database/schema.sql
    cd backend
    npm run seed

El seed ejecuta datos_prueba.sql y despues crea los usuarios de prueba, porque las contraseñas hay que cifrarlas con bcrypt y eso no se puede hacer en SQL. Los dos usuarios tienen la contraseña Prueba1234:

ana@asignador.es (rol usuario)
admin@asignador.es (rol admin)

El seed se puede ejecutar todas las veces que haga falta para volver a dejar los datos como al principio. Si solo se ejecuta datos_prueba.sql, los usuarios se quedan como estaban.

Ojo: schema.sql borra todo lo que haya en mazos_db, asi que solo se ejecuta para crear las tablas o cuando cambia el esquema.
