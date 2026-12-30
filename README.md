# Seis paradas y un regalo

Búsqueda del tesoro sobre un mapa interactivo. Seis paradas con pregunta y una parada secreta.

## Publicarla con GitHub Pages

1. Sube todos los archivos a la raíz de un repositorio.
2. En el repositorio: **Settings > Pages > Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En un par de minutos estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

En el plan gratuito de GitHub, Pages necesita que el repositorio sea público. Cualquiera que lo encuentre puede leer las respuestas y saber dónde está el regalo.

## Instalarla en el móvil

- **iPhone:** abre la dirección en Safari > Compartir > **Añadir a pantalla de inicio**.
- **Android:** abre la dirección en Chrome > menú > **Instalar aplicación** (o el botón de la portada).

Queda con el icono del regalo, a pantalla completa, y funciona sin conexión después de abrirla una vez.

## Cambiar el contenido

- Preguntas, respuestas, pistas y lo que dice el acompañante: `contenido.js`.
- Fecha de apertura de cada parada: campo `abre` en `contenido.js`.
- Para probarlo sin candados, añade `#prueba` al final de la dirección. Guarda su progreso aparte.
- Ilustraciones: `art/*.svg` (la caja de regalo y el acompañante están en `art/gift.js` y `art/amigo.js`).

## Créditos

Contornos del mapa: Natural Earth, vía world-atlas. Mapa: D3 7.8.5 (ISC). Tipografía: Gabarito (OFL).
