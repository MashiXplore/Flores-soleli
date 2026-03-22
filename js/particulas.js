/* =============================
   particulas.js — Confeti de flores
   ============================= */

(function() {

  var contenedor = document.getElementById('particulas');
  if (!contenedor) return;

  var emojis = ['🌻', '💛', '✨', '🌼', '⭐', '💫', '🌸', '🍀'];

  function crearParticula() {
    var el = document.createElement('div');
    el.classList.add('particula');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    var x = Math.random() * 100;        // posición X en %
    var duracion = 4 + Math.random() * 5; // segundos
    var tamano = 14 + Math.random() * 14;  // px

    el.style.left     = x + '%';
    el.style.top      = '-30px';
    el.style.fontSize = tamano + 'px';
    el.style.animationDuration = duracion + 's';
    el.style.animationDelay   = '0s';

    contenedor.appendChild(el);

    // Quitar del DOM al terminar
    setTimeout(function() {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, (duracion + 0.5) * 1000);
  }

  // Emitir partículas cada cierto tiempo
  function emitirContinuo() {
    crearParticula();
    var intervalo = 600 + Math.random() * 1200;
    setTimeout(emitirContinuo, intervalo);
  }

  // Primer lote al cargar
  for (var i = 0; i < 5; i++) {
    setTimeout(crearParticula, i * 300);
  }

  // Continuar emitiendo
  setTimeout(emitirContinuo, 2000);

})();
