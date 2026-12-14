# Una carta entre estrellas

Experiencia web romántica hecha con HTML, CSS y JavaScript puro.

## Ejecutar
1. Descomprime la carpeta.
2. Abre `index.html` en un navegador moderno. Para evitar restricciones con recursos locales, también puedes publicarla en GitHub Pages, Netlify o cualquier hosting estático.
3. En `script.js`, edita el objeto `LETTER_CONFIG` al comienzo del archivo.

## Personalización rápida
- `greeting`, `pageOne`, `pageTwo`: saludo y textos de cada página.
- `secret`, `finalMessage`, `backMessage`, `signature`: mensajes y firma.
- `photosPageOne`, `photosPageTwo`: `src`, `caption`, `date` y opcionalmente `alt`.
- `movieUrl`: enlace externo que abre en una pestaña nueva.
- `musicUrl`: ruta del MP3.
- `musicVolume`: volumen de 0 a 1.

## Fotos y GIF
Puedes usar URLs o guardar archivos en `assets/` y escribir, por ejemplo:
`src: "assets/nuestro-recuerdo.gif"`
Los GIF se muestran conservando su animación. No se fuerzan dimensiones de recorte sobre el archivo: se mantiene `object-fit: cover` en el marco; si quieres mostrar la imagen completa, cambia esa regla en `style.css` a `object-fit: contain`.

## Música
Copia un archivo MP3 a `assets/romantic-piano.mp3` o cambia `musicUrl`. La reproducción se intenta al tocar el sello; el control superior permite pausar y reanudar. Los navegadores móviles pueden exigir interacción del usuario.

## Publicar mediante QR
Sube la carpeta completa a un hosting estático y genera el QR con la URL pública HTTPS. No uses una ruta local de tu computador en el QR.

## Notas
- El contenido se escribe progresivamente; si la persona pasa a la segunda página, el texto de la primera se completa para que no se pierda.
- Las animaciones respetan `prefers-reduced-motion`.
- Las URLs de ejemplo de fotografías requieren conexión a internet. Reemplázalas por archivos propios para una experiencia privada y estable.
- El MP3 no se incluye: añade tu archivo de audio a `assets/`.
