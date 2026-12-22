# Asignador de mazos de Magic

Proyecto Intermodular de 2 DAM. Equipo: Ismael y Adrian.

## Que es

Una aplicacion que recomienda un mazo de Magic a quien no conoce el juego. Esta formada por una API (Node, Express y MySQL) y un frontend (HTML, CSS y JavaScript). De momento la API tiene el inicio de sesion con roles, los formatos y los mazos, y el frontend tiene el inicio de sesion y el listado de mazos.

## Requisitos

Node 20 o superior, MySQL 8, Git y la extension Live Server de VS Code para abrir el frontend.

## Puesta en marcha

1. Crear la base de datos y las tablas (pide la contraseña de MySQL):

```
mysql -u root -p < database/schema.sql
```

2. Copiar el archivo .env.example con el nombre .env en la raiz del repositorio y rellenar las variables (mas abajo).

3. Instalar y cargar los datos de prueba:

```
cd backend
npm install
npm run seed
```

4. Arrancar el backend:

```
npm run dev
```

   Para comprobar que funciona se abre http://localhost:3000/api/estado y tiene que devolver { "ok": true }.

5. Abrir frontend/login.html con Live Server (boton derecho, Open with Live Server). La direccion tiene que ser http://127.0.0.1:5500/login.html, la misma que FRONTEND_URL.

## Variables de entorno

- PORT: puerto de la API, por defecto 3000.
- DB_HOST, DB_PORT, DB_USER, DB_PASSWORD y DB_NAME: datos de conexion a MySQL. La base de datos se llama mazos_db.
- JWT_SECRET: clave con la que se firman los tokens. Tiene que ser larga y no se sube nunca a GitHub.
- FRONTEND_URL: direccion desde la que se abre el frontend, para permitirla en CORS (http://127.0.0.1:5500).

El .env no se sube a GitHub. Solo se sube el .env.example, que lleva los nombres de las variables sin valores.

## Usuarios de prueba

Los crea npm run seed y los dos tienen la contraseña Prueba1234.

- Usuario normal: ana@asignador.es
- Administrador: admin@asignador.es

El seed borra los datos y los vuelve a cargar, asi que se puede repetir todas las veces que haga falta.

## Pruebas

La coleccion de Thunder Client esta en docs/pruebas. Se ejecuta con Run All despues de npm run seed y con el entorno local, que ya lleva las variables baseUrl, token y tokenAdmin (las dos ultimas las rellena el login automaticamente).

## Documentacion

- docs/api.md: rutas, permisos y errores de la API.
- docs/alcance.md: objetivos, lo que entra y lo que no, y Definition of Done.
- docs/despliegue.md: como se publicara la aplicacion.
- docs/planificacion.md: sprints que quedan hasta el 19 de febrero.
