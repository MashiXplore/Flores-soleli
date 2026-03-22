/* =============================
   musica.js — Música local MP4
   ============================= */

(function() {

  /* =====================
     MOTOR DE AUDIO (MP4 local)
  ===================== */
  var audio = new Audio('sound/vivir.mp4');
  audio.loop = true;
  audio.volume = 0.7;

  var reproduciendo = false;

  function iniciarMusica() {
    audio.play().catch(function() {
      // El navegador bloqueó el autoplay, se reintentará con el clic
    });
    reproduciendo = true;
    actualizarUI(true);
  }

  function detenerMusica() {
    audio.pause();
    audio.currentTime = 0;
    reproduciendo = false;
    actualizarUI(false);
  }

  function pausarReanudar() {
    if (reproduciendo) {
      audio.pause();
      reproduciendo = false;
      actualizarUI(false);
    } else {
      audio.play();
      reproduciendo = true;
      actualizarUI(true);
    }
  }

  function actualizarUI(activo) {
    var icono = document.getElementById('iconoMusica');
    var viz   = document.getElementById('visualizador');
    if (icono) icono.textContent = activo ? '⏸ ♪' : '▶ ♪';
    if (viz) {
      if (activo) viz.classList.add('activo');
      else        viz.classList.remove('activo');
    }
  }

  /* =====================
     TYPEWRITER
  ===================== */
  var mensajes = [
    'Hoy queria decirte mi querida Soleli',
    'queria regalarte estas ',
    'flores amarillas virtuales XD 🌼',
    '¡Con todo el cariño que siento por ti',
    ' Te quiero Mucho ....!!!!! no lo olvides 💛✨'
  ];

  var idxMensaje = 0;
  var idxChar    = 0;
  var textoActual = '';

  function escribirCaracter() {
    var frase = mensajes[idxMensaje];
    var el    = document.getElementById('typewriterTexto');
    if (!el) return;

    if (idxChar < frase.length) {
      textoActual += frase[idxChar];
      el.textContent = textoActual;
      idxChar++;
      setTimeout(escribirCaracter, 55);
    } else {
      idxMensaje++;
      if (idxMensaje < mensajes.length) {
        setTimeout(function() {
          textoActual += '\n';
          el.textContent = textoActual;
          idxChar = 0;
          escribirCaracter();
        }, 650);
      } else {
        var cursor = document.getElementById('cursorTipo');
        if (cursor) cursor.style.display = 'none';
        var bots = document.getElementById('botonesCarta');
        if (bots) bots.style.display = 'flex';
      }
    }
  }

  /* =====================
     OVERLAY / MODAL
  ===================== */
  function cerrarOverlay() {
    var overlay = document.getElementById('overlayInicio');
    if (!overlay) return;
    overlay.classList.add('oculto');
    setTimeout(function() { overlay.style.display = 'none'; }, 500);
  }

  function abrirModal() {
    var modal = document.getElementById('modalImagen');
    if (modal) modal.style.display = 'flex';
  }

  function cerrarModal() {
    var modal = document.getElementById('modalImagen');
    if (modal) modal.style.display = 'none';
  }

/* =====================
     ARRANQUE
  ===================== */
  var arrancado = false;

  function arrancarTodo() {
    if (arrancado) return;
    arrancado = true;
    iniciarMusica();
    setTimeout(escribirCaracter, 700);
  }

  window.addEventListener('DOMContentLoaded', function() {

    var btnMusica = document.getElementById('btnMusica');
    if (btnMusica) btnMusica.addEventListener('click', pausarReanudar);

    var btnStop = document.getElementById('btnStop');
    if (btnStop) btnStop.addEventListener('click', detenerMusica);

    var btnCerrar = document.getElementById('btnCerrar');
    if (btnCerrar) btnCerrar.addEventListener('click', cerrarOverlay);

    var btnImagen = document.getElementById('btnImagen');
    if (btnImagen) btnImagen.addEventListener('click', abrirModal);

    var btnCerrarModal = document.getElementById('btnCerrarModal');
    if (btnCerrarModal) btnCerrarModal.addEventListener('click', cerrarModal);

    // Crear pantalla de bienvenida encima de todo
    var pantalla = document.createElement('div');
    pantalla.id = 'pantallaBienvenida';
    pantalla.style.cssText = [
      'position:fixed',
      'inset:0',
      'background:linear-gradient(135deg,#fffde7,#fff9c4)',
      'z-index:999',
      'display:flex',
      'flex-direction:column',
      'align-items:center',
      'justify-content:center',
      'cursor:pointer',
      'user-select:none'
    ].join(';');

    pantalla.innerHTML = [
      '<div style="font-size:80px;animation:bounce 1s ease-in-out infinite alternate">🌻</div>',
      '<div style="font-size:26px;color:#7a4c00;font-family:Georgia,serif;',
        'font-weight:bold;margin:20px 0 10px;text-align:center;padding:0 20px">',
        '¡Toca para abrir tu regalo! 💛</div>',
      '<div style="font-size:15px;color:#a07040;font-family:Georgia,serif">',
        '🎵 Con música incluida 🎵</div>',
      '<style>',
        '@keyframes bounce{from{transform:scale(1)}to{transform:scale(1.15)}}',
        '@keyframes pulso{0%,100%{opacity:1}50%{opacity:0.5}}',
      '</style>'
    ].join('');

    document.body.appendChild(pantalla);

    // Un solo clic/toque arranca todo y elimina la pantalla
    function iniciarPorGesto() {
      arrancarTodo();
      pantalla.style.transition = 'opacity 0.6s';
      pantalla.style.opacity = '0';
      pantalla.style.pointerEvents = 'none';
      setTimeout(function() {
        if (pantalla.parentNode) pantalla.parentNode.removeChild(pantalla);
      }, 650);
    }

    pantalla.addEventListener('click',      iniciarPorGesto, { once: true });
    pantalla.addEventListener('touchstart', iniciarPorGesto, { once: true });

  });

  window.musicaFlores = { iniciar: iniciarMusica, detener: detenerMusica };

})();