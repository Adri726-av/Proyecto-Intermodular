# Planificacion hasta el 19 de febrero

Proyecto: Asignador de mazos de Magic. Equipo: Ismael y Adrian.

Hasta ahora llevamos el diseño y la documentacion (Sprint 1), el CRUD de mazos con sus reglas de negocio (Sprint 2) y el inicio de sesion con roles, los formatos y el frontend conectado a la API (Sprint 3). Lo que falte el 19 de febrero no entra en la version final.

## Sprints restantes

| Sprint | Fechas | Objetivo | Historias de usuario | Responsables |
|---|---|---|---|---|
| 4 | 11 - 29 ene | Flujo principal completo: elegir formato, contestar el cuestionario y ver el mazo recomendado | HU-01, HU-02, HU-03, HU-05, HU-06, HU-07, HU-08, HU-09, HU-10 | Ismael (API), Adrian (pantallas) |
| 5 | 1 - 12 feb | Panel de administracion y funciones de prioridad media, con sus pruebas | HU-04, HU-11, HU-12, HU-13, HU-14, HU-15 | Ismael (rutas y pruebas), Adrian (panel y diseño movil) |
| 6 | 15 - 19 feb | Despliegue, memoria y entrega final | Ninguna nueva: correcciones de la revision | Ismael (despliegue), Adrian (memoria y demo) |

## Trabajo tecnico

- Sprint 4: preguntas de un formato con sus respuestas, POST /api/recomendaciones, detalle de un mazo y las pantallas de inicio, formato, cuestionario, resultado y detalle.
- Sprint 5: rutas de administracion de preguntas, respuestas y puntuaciones, ON DELETE CASCADE en puntuacion, paneles, barra de progreso, reiniciar el cuestionario y diseño para movil.

## Lo que no cabe

Todas las historias de usuario entran en estos tres sprints. Las ideas de la lista Podria tener de docs/alcance.md no estan planificadas: solo se haran si sobra tiempo en el Sprint 6, y si no, quedan fuera de la version final.
