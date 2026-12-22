# Plan de despliegue

Todavia no hay que publicar la aplicacion, pero aqui queda escrito como se hara. La aplicacion tiene tres partes: la API (Node y Express), el frontend (HTML, CSS y JavaScript) y la base de datos MySQL.

## 1. Donde

| Parte | Servicio |
|---|---|
| API (Node y Express) | Render, Web Service |
| Frontend | Render, Static Site |
| Base de datos MySQL | MySQL gestionado (Aiven for MySQL, plan Developer) |

La API ira en Render como Web Service y el frontend en Render como Static Site, los dos desde el repositorio de GitHub. Render tiene plan gratuito para los dos, pero los servicios gratuitos se duermen cuando pasa un rato sin peticiones y la primera tarda en responder.

La base de datos MySQL ira en un servicio de MySQL gestionado, por ejemplo Aiven for MySQL en su plan Developer, que es de pago (unos 5 dolares al mes). El plan gratuito de MySQL de Aiven ya se ha retirado y en Render MySQL solo se puede montar como servicio de pago. Como alternativa gratuita se puede pasar la base de datos a MongoDB Atlas (cluster M0); en ese caso solo cambiaria la carpeta repositories, porque el resto de capas no sabe nada de SQL. Esta decision hay que hablarla con el profesor antes del Sprint 6.

## 2. Requisitos

Node 20 o superior, MySQL 8, una cuenta de Render conectada al repositorio de GitHub y una cuenta en el servicio de MySQL elegido. Para las copias de seguridad, el programa mysqldump que viene con MySQL.

## 3. Variables de entorno

Estas son las variables de la API en produccion (los valores no se escriben en ningun fichero del repositorio). En Render se escriben en el apartado Environment de cada servicio. Alli no hay fichero .env y el PORT lo pone la plataforma.

```
DB_HOST
DB_PORT
DB_USER
DB_PASSWORD
DB_NAME
JWT_SECRET
FRONTEND_URL
```

JWT_SECRET tiene que ser una clave larga y distinta de la de desarrollo. FRONTEND_URL es la direccion del Static Site de Render, sin barra final. El frontend no usa variables: la direccion de la API esta en una sola constante, en frontend/js/config.js.

## 4. Pasos

1. En el servicio de MySQL se crea la base de datos y se permite el acceso desde fuera (en Aiven, la lista de IP permitidas; como la IP de Render cambia, se deja abierta).
2. Se cargan las tablas con database/schema.sql, usando los datos de conexion de produccion. El script borra y crea la base mazos_db, asi que DB_NAME tiene que ser mazos_db. Aiven exige conexion cifrada (SSL): antes de desplegar hay que añadir la opcion ssl en src/db.js y src/seed.js.
3. En Render se crea un Web Service desde el repositorio con la carpeta raiz backend, Build Command npm install y Start Command npm start.
4. En el apartado Environment del Web Service se escriben las variables del punto anterior.
5. Se carga la informacion inicial (apartado 5).
6. Se copia la direccion de la API de Render en la constante API de frontend/js/config.js (terminada en /api), y se sube el cambio a main.
7. En Render se crea un Static Site desde el repositorio con la carpeta de publicacion frontend y sin Build Command.
8. Se escribe la direccion del Static Site en FRONTEND_URL de la API y se vuelve a desplegar.
9. Se hace la comprobacion del apartado 6.

## 5. Base de datos

Las tablas se crean con database/schema.sql. Los datos iniciales (formatos, mazos, preguntas, respuestas, puntuaciones y los usuarios de prueba) se cargan con npm run seed desde la carpeta backend, con las variables DB_ apuntando a la base de produccion. Ojo: el seed borra todos los datos antes de cargar, asi que solo se ejecuta la primera vez y nunca cuando ya hay datos reales.

Copia de seguridad: una vez por semana, con este comando (pide la contraseña):

```
mysqldump -h HOST -P PUERTO -u USUARIO -p mazos_db > copia_AAAA-MM-DD.sql
```

Las copias se guardan fuera del repositorio, porque contienen los hashes de las contraseñas.

## 6. Comprobacion

Primero se abre la direccion de la API con /api/estado al final, que tiene que devolver { "ok": true }. Despues se abre el Static Site, se inicia sesion con un usuario de prueba y se comprueba que salen los mazos. Por ultimo, se ejecuta la coleccion de Thunder Client de docs/pruebas con un entorno nuevo llamado produccion (se duplica el entorno local y se cambia baseUrl por la direccion de la API de Render). Los servicios gratuitos de Render tardan en despertar, asi que si falla la primera peticion se repite.

## 7. Vuelta atras

Si una version nueva falla, en Render se vuelve al despliegue anterior desde el historial de despliegues del servicio (rollback). Si eso no basta, se vuelve a la etiqueta anterior de main (por ejemplo v0.3), se despliega esa version y se restaura la ultima copia de seguridad:

```
mysql -h HOST -P PUERTO -u USUARIO -p mazos_db < copia_AAAA-MM-DD.sql
```
