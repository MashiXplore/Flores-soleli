/* =============================
   flores.js — Genera pétalos SVG
   ============================= */

(function() {

  // Configuración por flor: [id, cantidad de pétalos, tamaño petalo]
  const flores = [
    { id: 'p1', petalos: 8,  w: 20, h: 34 },
    { id: 'p2', petalos: 10, w: 24, h: 42 },
    { id: 'p3', petalos: 8,  w: 20, h: 34 },
    { id: 'p4', petalos: 12, w: 26, h: 46 },
    { id: 'p5', petalos: 8,  w: 20, h: 34 },
    { id: 'p6', petalos: 10, w: 24, h: 42 },
  ];

  flores.forEach(function(f) {
    const contenedor = document.getElementById(f.id);
    if (!contenedor) return;

    const angulo = 360 / f.petalos;

    for (let i = 0; i < f.petalos; i++) {
      const div = document.createElement('div');
      div.classList.add('petalo');
      div.style.width  = f.w + 'px';
      div.style.height = f.h + 'px';
      div.style.transform = 'rotate(' + (angulo * i) + 'deg) translateY(-' + (f.h * 0.5) + 'px)';
      contenedor.appendChild(div);
    }
  });

})();
