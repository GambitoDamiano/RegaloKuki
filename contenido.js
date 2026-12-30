/* CONTENIDO DEL JUEGO: aquí se cambian preguntas, pistas y el escondite.
   Pregunta con botones: opts + ok (posición de la correcta, contando desde 0).
   Pregunta escrita:     accept (respuestas válidas; dan igual mayúsculas y tildes).
   antes: título que se ve hasta acertar, cuando el nombre del lugar daría la respuesta. */
/* abre: cuándo se quita el candado de cada parada (+01:00 = hora de Madrid y Praga en invierno). */
const PARADAS = [
  { name: 'Blox', place: 'Evropská, Praga', at: [14.3925, 50.0995], km: 9, art: 'blox', abre: '2027-01-01T00:00:00+01:00',
    dice: 'Empezamos en Blox. ¿Te suena?',
    q: '¿Qué línea de tranvía une Dejvická con Karlín?',
    opts: ['8', '26', '12', '4'], ok: 0,
    hint: 'Túmbalo y parece el infinito.', win: '¡Eso es! Primera parada superada.' },
  { name: 'Střelecký ostrov', place: 'Praga, en medio del Moldava', at: [14.4096, 50.0813], km: 5, art: 'isla', abre: '2027-01-02T00:00:00+01:00',
    dice: 'Un paseo junto al Moldava.',
    q: '¿Qué animales viven en Střelecký ostrov?',
    opts: ['Hurón', 'Tejón', 'Ratón', 'Nutria'], ok: 3,
    hint: 'Les encanta nadar.', win: '¡Correcto! Toca salir de Praga.' },
  { name: 'Santa Bárbara', antes: 'Kutná Hora', place: 'Kutná Hora', at: [15.2636, 49.9448], km: 130, art: 'barbara', abre: '2027-01-03T00:00:00+01:00',
    dice: '¡Qué vistas hay desde aquí!',
    q: '¿Cómo se llama la iglesia de Kutná Hora?',
    opts: ['St. Agnes', 'St. Estefanía', 'St. Bárbara', 'St. Ana'], ok: 2,
    hint: 'Es la patrona de los mineros.', win: '¡Muy bien! Prepara la maleta: el siguiente salto es largo.' },
  { name: 'Templo de Debod', place: 'Madrid', at: [-3.7178, 40.4240], km: 900, art: 'debod', abre: '2027-01-04T00:00:00+01:00',
    dice: 'Atardecer en Madrid.',
    q: '¿Cuál es la ciudad italiana que también recibió un templo de Egipto?',
    opts: ['Turín', 'Bolonia', 'Nápoles', 'Ferrara'], ok: 0,
    hint: 'Tiene un museo egipcio muy famoso.', win: '¡Sí! Ahora, rumbo al norte.' },
  { name: 'Guggenheim', place: 'Bilbao', at: [-2.9340, 43.2687], km: 520, art: 'gugg', abre: '2027-01-05T00:00:00+01:00',
    dice: '¡Aúpa! Ya estamos en Bilbao.',
    q: '¿Cuál es la mascota del Athletic de Bilbao?',
    opts: ['Tigre', 'Águila', 'León', 'Gaviota'], ok: 2,
    hint: 'Su estadio es San Mamés, y a San Mamés lo echaron a estas fieras.', win: '¡Bravo! La última está muy cerca.' },
  { name: 'Centro Botín', place: 'Santander', at: [-3.8014, 43.4609], km: 260, art: 'botin', abre: '2027-01-06T00:00:00+01:00',
    dice: '¡Huele a mar!',
    q: '¿Cómo se llama la costa oeste de Santander?',
    opts: ['Costa Quemada', 'Costa Quebrada', 'Costa Ahumada', 'Costa Oeste'], ok: 1,
    hint: 'Sus acantilados parecen rotos a pedazos.', win: '¡Lo lograste! Ya no quedan preguntas.' }
];
/* Parada secreta: no aparece en ningún sitio hasta abrir la caja. */
const SECRETA = { name: 'Seúl', place: 'Corea del Sur', at: [126.9882, 37.5512], km: 900, art: 'seul' };
const FINAL = { titulo: '¡Lo has conseguido!', texto: 'Por debajo del Blox 👀' };
/* Lo que dice el acompañante fuera de las paradas. */
const DICE = {
  portada: '¡Hola, Kuki! Vamos a ver si lo consigues. Soy Pippo.', viaje: '¡Vámonos!', fallo: 'Uy, casi. Prueba otra vez.',
  acierto: ['¡Muy bien!', '¡Esa era!', '¡Qué crack!', '¡Perfecto!', '¡Toma ya!', '¡Seis de seis!'],
  caja: '¿La abrimos?', abierta: '¡Sorpresa! Aún queda un viaje.', vuelo: '¡Abróchate el cinturón!',
  espera: 'Paciencia, Kuki. ¡Todavía no!', manana: 'Mañana más. ¡Te espero!', abre: '¡Ya está abierta! ¿Vamos?',
  secreta: '¡Por fin, Seúl!', final: 'Tu regalo está aquí. ¡Disfrútalo!'
};
const EJEMPLO = false;                       // true muestra «Preguntas de ejemplo» en el pie
