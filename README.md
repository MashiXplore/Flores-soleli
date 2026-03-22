# 🌻 Flores Amarillas

Un regalo digital animado con flores amarillas, música y partículas, hecho con HTML, CSS y JavaScript puro. Sin dependencias externas.

## Estructura del proyecto

```
flores-amarillas/
├── index.html          ← Página principal
├── css/
│   └── style.css       ← Todos los estilos y animaciones
├── js/
│   ├── flores.js       ← Genera los pétalos dinámicamente
│   ├── musica.js       ← Música con Web Audio API (sin archivos de audio)
│   └── particulas.js   ← Confeti de emojis flotantes
├── sound/
│   └── (vacío — la música se genera con Web Audio API, no necesita archivos)
└── README.md
```

## Características

- 🌻 **6 girasoles animados** que se mecen con diferentes ritmos
- ☀️ **Sol y nubes** que se mueven en el cielo
- 🦋 **2 mariposas** que vuelan por la escena
- 🎵 **Música generada** con Web Audio API — melodía alegre en Do mayor, sin archivos externos
- 📊 **Visualizador de música** con barras animadas
- 💛 **Partículas/confeti** de flores y estrellas cayendo
- 💬 **Mensaje personalizable** flotante

## Cómo usar

1. Clona o descarga el repositorio
2. Abre `index.html` en cualquier navegador moderno
3. Haz clic en **▶ ♪ Música** para reproducir la melodía

> No necesita servidor — funciona abriendo el archivo directamente en el navegador.

## Personalizar el mensaje

En `index.html`, busca estas líneas y cámbia el texto:

```html
<div class="mensaje-texto">🌻 ¡Hoy es para regalarte flores amarillas! 🌻</div>
<div class="mensaje-sub">Con todo el cariño del mundo para ti 💛</div>
```

## Notas sobre la música

La música **no necesita archivos `.mp3` ni `.ogg`**. Se genera en tiempo real usando la [Web Audio API](https://developer.mozilla.org/es/docs/Web/API/Web_Audio_API) del navegador, con osciladores de onda triangular (sonido suave y cálido). La melodía es una secuencia original en escala de Do mayor.

## Compatibilidad

Funciona en todos los navegadores modernos:
- Chrome / Edge / Brave ✅
- Firefox ✅
- Safari ✅ (iOS también)

## GitHub Pages

Si subes este proyecto a GitHub, puedes activar **GitHub Pages** desde `Settings → Pages → Branch: main → / (root)` y tendrás una URL pública para compartir tu regalo. 🎁

---

Hecho con 💛 para regalar felicidad.
