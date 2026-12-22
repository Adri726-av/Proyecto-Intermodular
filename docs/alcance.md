Alcance del producto minimo viable

Proyecto: Asignador de mazos de Magic. Equipo: Ismael y Adrian. Sprint 2.

Objetivos medibles

Primero: que una persona que no conoce Magic obtenga un mazo recomendado desde el movil sin ayuda. Se mide con una prueba a 5 personas, y todas tienen que terminar el cuestionario y ver su resultado en menos de 2 minutos. Fecha: 19/02/2027, entrega final.

Segundo: que la API cumpla todas las reglas de negocio implementadas. Se mide con la coleccion de Thunder Client, y el 100 % de los tests tienen que salir en verde con Run All. Fecha: al cerrar cada sprint.

Tercero: que el administrador mantenga los mazos sin tocar la base de datos. Se mide creando, editando y dando de baja un mazo desde el panel, y comprobando que el mazo dado de baja deja de salir en las recomendaciones. Fecha: entrega final del proyecto.

Que entra y que no (MoSCoW)

Debe tener:
Elegir formato (HU-02)
Responder el cuestionario y corregir respuestas (HU-03, HU-05)
Aviso si faltan preguntas obligatorias (HU-06, RN-001)
Mazo recomendado con sus motivos (HU-07, HU-08, RN-002, RN-003, RN-007)
Mostrar los mazos empatados (HU-09, RN-004)
Detalle del mazo con enlace a su lista (HU-10, RN-005)

Deberia tener:
Barra de progreso del cuestionario (HU-04)
Panel de administracion de mazos (HU-14)
Panel de preguntas y respuestas (HU-12)
Panel de puntuaciones de cada respuesta a cada mazo (HU-13)
Diseño adaptado al movil (HU-15)
Inicio de sesion con roles de usuario y administrador, para proteger la API (Sprint 3)
Reiniciar el cuestionario (HU-11, RN-008)

Podria tener:
Filtros por presupuesto y nivel de juego
Explicacion de colores y cartas clave de cada mazo
Mas formatos ademas de Commander
Colaboracion con tiendas y comunidades locales

No tendra en este proyecto:
Guardar las respuestas o el historial de cada usuario
Compra de cartas o mazos y enlaces de afiliacion
Constructor de listas de cartas
App nativa para Android o iOS
Precios de cartas en tiempo real

Definition of Done

Una tarea esta terminada cuando:

El codigo esta en develop mediante una Pull Request revisada y aprobada por el otro miembro, con al menos un comentario.
Las peticiones de la tarea estan en la coleccion de Thunder Client (carpeta docs/pruebas) y todos sus tests pasan con Run All.
Hay al menos un caso de error por ruta y las reglas de negocio se validan en el servidor.
El archivo api.md y el README estan actualizados.
No hay credenciales en el repositorio: el .env no se sube y el .env.example lleva solo los nombres de las variables.
La tarjeta de Trello esta en Hecho.
Funciona en el ordenador del otro compañero siguiendo solo el README.
