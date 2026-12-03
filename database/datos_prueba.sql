SET SQL_SAFE_UPDATES = 0;

DELETE FROM puntuacion;
DELETE FROM respuesta;
DELETE FROM pregunta;
DELETE FROM mazo;
DELETE FROM formato;

ALTER TABLE formato AUTO_INCREMENT = 1;
ALTER TABLE pregunta AUTO_INCREMENT = 1;
ALTER TABLE respuesta AUTO_INCREMENT = 1;
ALTER TABLE mazo AUTO_INCREMENT = 1;

INSERT INTO formato (id_formato, nombre, descripcion) VALUES
(1, 'Commander', 'Partidas de 3 o 4 jugadores con un mazo de 100 cartas y un comandante que lidera el mazo.'),
(2, 'Standard', 'Partidas de dos jugadores con las cartas de las colecciones más nuevas. Es el formato más rápido de aprender.');

INSERT INTO mazo (id_mazo, nombre, id_formato, colores, estilo, descripcion, enlace, activo) VALUES
(1, 'Elfos Rampantes', 1, 'Verde', 'Ramp', 'Un mazo de elfos que te da mucho maná pronto para soltar bichos enormes antes de que tus rivales reaccionen. Muy fácil de entender para empezar.', 'https://ejemplo.com/listas/elfos-rampantes', 1),
(2, 'Control Azul-Negro', 1, 'Azul, Negro', 'Control', 'Juegas con calma, anulas lo peligroso que hacen los demás y ganas tarde con pocas cartas muy buenas. Hay que pensar cada turno.', 'https://ejemplo.com/listas/control-azul-negro', 1),
(3, 'Zombis Antiguos', 1, 'Negro', 'Aggro', 'Un mazo viejo de zombis que ya no se recomienda. Se queda dado de baja para probar que no aparece.', 'https://ejemplo.com/listas/zombis-antiguos', 0),
(4, 'Guerreros Rojo-Blanco', 1, 'Rojo, Blanco', 'Aggro', 'Muchas criaturas pequeñas que atacan desde el primer turno. Sencillo de jugar y las partidas se acaban rápido.', 'https://ejemplo.com/listas/guerreros-rojo-blanco', 1),
(5, 'Goblins Rojos', 2, 'Rojo', 'Aggro', 'Goblins rápidos y hechizos que hacen daño directo al rival. Si te gusta atacar sin parar, este es el tuyo.', 'https://ejemplo.com/listas/goblins-rojos', 1),
(6, 'Bosque Oscuro', 2, 'Verde, Negro', 'Midrange', 'Criaturas fuertes y algún truco de control para las partidas más largas. Aguanta bien contra casi todo.', 'https://ejemplo.com/listas/bosque-oscuro', 1);

INSERT INTO pregunta (id_pregunta, texto, obligatoria, activa, id_formato) VALUES
(1, '¿Cómo te gusta ganar una partida?', 1, 1, 1),
(2, '¿Te gusta pensar mucho cada jugada?', 1, 1, 1),
(3, '¿Qué duración de partida prefieres?', 1, 1, 1),
(4, '¿Te apetece hacer combos muy complicados?', 0, 0, 1),
(5, '¿Cómo te gusta ganar?', 1, 1, 2),
(6, '¿A qué ritmo te gusta jugar?', 1, 1, 2);

INSERT INTO respuesta (id_respuesta, id_pregunta, texto) VALUES
(1, 1, 'Soltando criaturas enormes que nadie puede parar'),
(2, 1, 'Controlando lo que hacen los demás'),
(3, 1, 'Atacando muy rápido desde el principio'),
(4, 2, 'Sí, me gusta pensar cada jugada'),
(5, 2, 'Depende de cómo vaya la partida'),
(6, 2, 'No, prefiero jugar sin complicarme'),
(7, 3, 'Cortas, de menos de una hora'),
(8, 3, 'Largas, aunque duren toda la tarde'),
(9, 3, 'Me da igual'),
(10, 4, 'Sí, me encantan'),
(11, 4, 'No, mejor algo sencillo'),
(12, 5, 'Con criaturas pequeñas y rápidas'),
(13, 5, 'Con criaturas grandes y resistentes'),
(14, 5, 'Con calma, aguantando a que el rival se equivoque'),
(15, 6, 'Rápido'),
(16, 6, 'Normal'),
(17, 6, 'Tranquilo');

INSERT INTO puntuacion (id_respuesta, id_mazo, puntos) VALUES
(1, 1, 3),
(2, 2, 4),
(3, 4, 4),
(3, 3, 3),
(4, 2, 4),
(4, 1, 1),
(5, 1, 2),
(5, 2, 2),
(5, 4, 1),
(6, 4, 2),
(6, 1, 2),
(7, 4, 3),
(7, 1, 1),
(8, 2, 3),
(8, 1, 2),
(9, 1, 1),
(9, 2, 1),
(9, 4, 1),
(10, 2, 1),
(12, 5, 4),
(13, 6, 3),
(14, 6, 2),
(15, 5, 3),
(16, 6, 2),
(16, 5, 1),
(17, 6, 3);
