# carpeta sound/

La música de este proyecto se genera directamente con **Web Audio API** en el archivo `js/musica.js`.

No se necesitan archivos `.mp3`, `.ogg` ni ningún otro archivo de audio.

Si en el futuro quieres agregar tu propia canción:
1. Coloca aquí tu archivo, por ejemplo: `sound/mi-cancion.mp3`
2. En `index.html` agrega un elemento `<audio>`:

```html
<audio id="miAudio" src="sound/mi-cancion.mp3" loop></audio>
```

3. En `js/musica.js`, reemplaza la lógica por:

```javascript
var audio = document.getElementById('miAudio');
btn.addEventListener('click', function() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});
```
