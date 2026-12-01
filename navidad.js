/*
 * Temporada navideña — Sothysalud IPS
 * Cinta festiva en la parte superior + mensaje de Navidad / Año Nuevo.
 *
 * - Se muestra solo del 30 de noviembre al 6 de enero (hora de Bogotá).
 * - El mensaje aparece una vez al día; el botón del árbol lo vuelve a abrir.
 * - 24 y 25 de diciembre: mensaje del nacimiento de Jesús y la estrella de Belén.
 * - Desde el 28 de diciembre: mensaje de Año Nuevo.
 * - Vista previa en cualquier fecha: agregar ?navidad=1 a la URL (?navidad=0 lo oculta);
 *   para ver otro día: ?navidad=1&navidad_fecha=2026-12-24
 * - Público: <script src="navidad.js" data-publico="equipo"> para el mensaje
 *   interno (Sirio, administración); sin atributo, el mensaje es para clientes.
 *
 * Archivo idéntico en: campus-sothysalud, sirio-2026, sothysaludips-web,
 * sothysalud-comercial-, sothysalud-comercial-maestro.
 */
(function () {
  'use strict';
  if (window.__sothyNavidad) return;
  window.__sothyNavidad = true;

  var script = document.currentScript;
  var publico = (script && script.getAttribute('data-publico')) || 'clientes';

  // ---- Fecha (Bogotá) y temporada --------------------------------------
  var hoy;
  try {
    var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' })
      .format(new Date()).split('-');
    hoy = { y: +p[0], m: +p[1], d: +p[2] };
  } catch (e) {
    var n = new Date();
    hoy = { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() };
  }
  var forzar = null;
  try { forzar = new URLSearchParams(location.search).get('navidad'); } catch (e) {}
  if (forzar === '0') return;
  try {
    var fp = (new URLSearchParams(location.search).get('navidad_fecha') || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (fp) hoy = { y: +fp[1], m: +fp[2], d: +fp[3] };
  } catch (e) {}
  var enTemporada = (hoy.m === 11 && hoy.d >= 30) || hoy.m === 12 || (hoy.m === 1 && hoy.d <= 6);
  if (!enTemporada && forzar !== '1') return;

  var nochebuena = hoy.m === 12 && (hoy.d === 24 || hoy.d === 25);
  var anioNuevo = (hoy.m === 12 && hoy.d >= 28) || hoy.m === 1;
  var proximoAnio = hoy.m === 12 ? hoy.y + 1 : hoy.y;
  var anioQueTermina = proximoAnio - 1;

  var textos = {
    clientes: anioNuevo ? {
      titulo: '¡Feliz Año ' + proximoAnio + '!',
      cuerpo: 'Gracias por acompañarnos en ' + anioQueTermina + '. Que el nuevo año llegue cargado de salud, bienestar y entornos de trabajo seguros para usted y para su gente.',
      firma: 'Con gratitud, el equipo de Sothysalud IPS'
    } : {
      titulo: '¡Feliz Navidad!',
      cuerpo: 'Gracias por confiar en Sothysalud IPS este año. Que esta Navidad llegue con salud, paz y bienestar para usted, su familia y su equipo de trabajo. Cuidar de su gente es nuestro mejor regalo.',
      firma: 'Con cariño, el equipo de Sothysalud IPS'
    },
    equipo: anioNuevo ? {
      titulo: '¡Feliz Año ' + proximoAnio + ', equipo!',
      cuerpo: 'Cerramos ' + anioQueTermina + ' gracias a ustedes. Que el año que empieza nos encuentre unidos, con salud y con las mismas ganas de cuidar a cada trabajador que llega a nuestras puertas.',
      firma: 'Dirección · Sothysalud IPS'
    } : {
      titulo: '¡Feliz Navidad, equipo!',
      cuerpo: 'Gracias por cada paciente atendido con calidez y rigor este año. Ustedes son el corazón de Sothysalud IPS. Que esta Navidad les traiga descanso, alegría y salud junto a sus familias.',
      firma: 'Dirección · Sothysalud IPS'
    }
  };
  if (nochebuena) {
    var tituloBelen = hoy.d === 24 ? '¡Feliz Nochebuena!' : '¡Feliz Navidad!';
    textos = {
      clientes: {
        titulo: tituloBelen,
        cuerpo: 'Celebramos el nacimiento de Jesús, la luz que llegó al mundo para traer esperanza y amor. Así como la estrella de Belén guió a los Reyes Magos hasta el pesebre, en Sothysalud IPS nuestra estrella Sirio guía a las empresas hacia el bienestar y la salud de su gente. Que esa luz ilumine su hogar en esta Navidad.',
        firma: 'Con cariño, el equipo de Sothysalud IPS'
      },
      equipo: {
        titulo: tituloBelen.replace('!', ', equipo!'),
        cuerpo: 'Celebramos el nacimiento de Jesús, la luz que trajo esperanza al mundo. Así como la estrella de Belén guió a los Reyes Magos, nuestra estrella Sirio guía cada día a las empresas hacia el bienestar y la salud, y son ustedes quienes la hacen brillar. Feliz Navidad junto a sus familias.',
        firma: 'Dirección · Sothysalud IPS'
      }
    };
  }
  var t = textos[publico] || textos.clientes;

  // ---- Estilos ---------------------------------------------------------
  var css = '' +
    '.sn-cinta{position:fixed;top:0;left:0;right:0;height:6px;z-index:2147483000;pointer-events:none;' +
      'background:repeating-linear-gradient(135deg,#b3172b 0 14px,#f7f1e3 14px 20px,#1d7a46 20px 34px,#f7f1e3 34px 40px);' +
      'box-shadow:0 1px 3px rgba(0,0,0,.18)}' +
    '.sn-cinta:after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:2px;background:#d4a52c}' +
    '.sn-lazo{position:fixed;top:0;left:50%;width:44px;height:30px;margin-left:-22px;z-index:2147483001;pointer-events:none;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.25))}' +
    '.sn-btn{position:fixed;left:16px;bottom:16px;width:46px;height:46px;border-radius:50%;border:2px solid #d4a52c;' +
      'background:#1d7a46;color:#fff;cursor:pointer;z-index:2147483001;display:flex;align-items:center;justify-content:center;' +
      'box-shadow:0 4px 14px rgba(0,0,0,.25);padding:0;transition:transform .2s}' +
    '.sn-btn:hover{transform:scale(1.08)}.sn-btn:focus-visible{outline:3px solid #d4a52c;outline-offset:2px}' +
    '.sn-card{position:fixed;left:16px;bottom:74px;width:360px;max-width:calc(100vw - 32px);box-sizing:border-box;z-index:2147483002;' +
      'background:#fffdf8;color:#1a2433;border-radius:14px;overflow:hidden;font-family:"Segoe UI",Arial,sans-serif;' +
      'box-shadow:0 12px 40px rgba(0,0,0,.28);opacity:0;transform:translateY(14px);transition:opacity .35s,transform .35s}' +
    '.sn-card.sn-on{opacity:1;transform:none}' +
    '.sn-card-top{height:8px;background:repeating-linear-gradient(135deg,#b3172b 0 14px,#f7f1e3 14px 20px,#1d7a46 20px 34px,#f7f1e3 34px 40px)}' +
    '.sn-card-in{padding:18px 20px 18px 20px;display:flex;gap:14px;align-items:flex-start}' +
    '.sn-card-in>svg{flex:0 0 34px;margin-top:2px}.sn-card-in>svg.sn-belen{flex:0 0 44px;margin-top:-4px}' +
    '.sn-card h2{margin:0 0 6px;font-size:19px;line-height:1.25;color:#b3172b;font-weight:700;font-family:Georgia,"Times New Roman",serif}' +
    '.sn-card p{margin:0 0 10px;font-size:14px;line-height:1.5;color:#33404f}' +
    '.sn-card .sn-firma{margin:0;font-size:13px;font-style:italic;color:#1d7a46}' +
    '.sn-x{position:absolute;top:12px;right:10px;width:30px;height:30px;border:0;background:transparent;color:#6b7684;' +
      'font-size:22px;line-height:30px;cursor:pointer;border-radius:50%;padding:0}' +
    '.sn-x:hover{background:#f1ece0;color:#1a2433}.sn-x:focus-visible{outline:2px solid #1d7a46}' +
    '.sn-copo{position:fixed;top:-12px;z-index:2147482999;pointer-events:none;color:#fff;' +
      'text-shadow:0 0 2px rgba(80,110,140,.7);animation:sn-caer linear forwards}' +
    '@keyframes sn-caer{to{transform:translate3d(var(--sn-dx),105vh,0) rotate(220deg);opacity:.15}}' +
    '@media (max-width:480px){.sn-card{bottom:72px}.sn-card-in{padding:16px}.sn-card h2{font-size:17px}}' +
    '@media print{.sn-cinta,.sn-lazo,.sn-btn,.sn-card,.sn-copo{display:none!important}}' +
    '@media (prefers-reduced-motion:reduce){.sn-card{transition:none}.sn-copo{display:none}}';

  var arbol = '<svg width="34" height="40" viewBox="0 0 34 40" aria-hidden="true">' +
    '<path d="M17 2l3 6h-6z" fill="#d4a52c"/>' +
    '<path d="M17 7L6 21h6L4 31h26l-8-10h6z" fill="#1d7a46"/>' +
    '<rect x="14" y="31" width="6" height="6" rx="1" fill="#7a4b2a"/>' +
    '<circle cx="13" cy="18" r="1.8" fill="#b3172b"/><circle cx="21" cy="24" r="1.8" fill="#d4a52c"/>' +
    '<circle cx="11" cy="27" r="1.8" fill="#d4a52c"/><circle cx="23" cy="28.5" r="1.8" fill="#b3172b"/></svg>';

  var estrella = '<svg class="sn-belen" width="44" height="56" viewBox="0 0 44 56" aria-hidden="true">' +
    '<defs><radialGradient id="sn-brillo"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".95"/>' +
    '<stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient></defs>' +
    '<circle cx="22" cy="18" r="17" fill="url(#sn-brillo)"/>' +
    '<path d="M22 0 L25 15 L40 18 L25 21 L22 56 L19 21 L4 18 L19 15 Z" fill="#d4a52c"/>' +
    '<path d="M22 8 L23.6 16.4 L32 18 L23.6 19.6 L22 30 L20.4 19.6 L12 18 L20.4 16.4 Z" fill="#fff3c4"/>' +
    '<path d="M13 9 L22 18 L31 9 M13 27 L22 18 L31 27" stroke="#d4a52c" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>';
  if (nochebuena) arbol = estrella;

  var lazo = '<svg class="sn-lazo" viewBox="0 0 44 30" aria-hidden="true">' +
    '<path d="M22 9C16 1 4 1 5 9c1 6 10 6 17 0z" fill="#b3172b"/>' +
    '<path d="M22 9c6-8 18-8 17 0-1 6-10 6-17 0z" fill="#b3172b"/>' +
    '<path d="M22 9c-3 5-7 12-11 19l5-1 2 3c2-7 3-14 4-21z" fill="#94111f"/>' +
    '<path d="M22 9c3 5 7 12 11 19l-5-1-2 3c-2-7-3-14-4-21z" fill="#94111f"/>' +
    '<ellipse cx="22" cy="9" rx="4" ry="3.6" fill="#d4a52c"/></svg>';

  function montar() {
    if (!document.body) return;
    var st = document.createElement('style');
    st.id = 'sn-estilos';
    st.textContent = css;
    document.head.appendChild(st);

    var cinta = document.createElement('div');
    cinta.className = 'sn-cinta';
    cinta.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cinta);
    document.body.insertAdjacentHTML('beforeend', lazo);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sn-btn';
    btn.setAttribute('aria-label', 'Ver mensaje de temporada');
    btn.title = t.titulo;
    btn.innerHTML = '<svg width="24" height="28" viewBox="4 2 26 36" aria-hidden="true">' +
      '<path d="M17 2l3 6h-6z" fill="#d4a52c"/><path d="M17 7L6 21h6L4 31h26l-8-10h6z" fill="#fff"/>' +
      '<rect x="14" y="31" width="6" height="6" rx="1" fill="#f7f1e3"/></svg>';
    document.body.appendChild(btn);

    var card = null;
    function cerrar() {
      if (!card) return;
      var c = card; card = null;
      c.classList.remove('sn-on');
      setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 400);
      btn.setAttribute('aria-expanded', 'false');
    }
    function abrir(conNieve) {
      if (card) { cerrar(); return; }
      card = document.createElement('div');
      card.className = 'sn-card';
      card.setAttribute('role', 'dialog');
      card.setAttribute('aria-label', t.titulo);
      card.innerHTML = '<div class="sn-card-top"></div>' +
        '<button type="button" class="sn-x" aria-label="Cerrar">&times;</button>' +
        '<div class="sn-card-in">' + arbol +
        '<div style="padding-right:18px"><h2></h2><p></p><p class="sn-firma"></p></div></div>';
      card.querySelector('h2').textContent = t.titulo;
      card.querySelector('p').textContent = t.cuerpo;
      card.querySelector('.sn-firma').textContent = t.firma;
      card.querySelector('.sn-x').addEventListener('click', cerrar);
      document.body.appendChild(card);
      btn.setAttribute('aria-expanded', 'true');
      requestAnimationFrame(function () { requestAnimationFrame(function () { if (card) card.classList.add('sn-on'); }); });
      if (conNieve) nevar();
    }
    btn.addEventListener('click', function () { abrir(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });

    // Mostrar el mensaje automáticamente una vez al día.
    var clave = 'sothy-navidad-visto';
    var marca = hoy.y + '-' + hoy.m + '-' + hoy.d;
    var visto = null;
    try { visto = localStorage.getItem(clave); } catch (e) {}
    if (visto !== marca || forzar === '1') {
      setTimeout(function () {
        abrir(true);
        try { localStorage.setItem(clave, marca); } catch (e) {}
      }, 1200);
    }
  }

  function nevar() {
    try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
    var total = window.innerWidth < 600 ? 16 : 30;
    for (var i = 0; i < total; i++) {
      var f = document.createElement('span');
      f.className = 'sn-copo';
      f.setAttribute('aria-hidden', 'true');
      f.textContent = '❄';
      var dur = 6 + Math.random() * 5;
      f.style.left = (Math.random() * 100) + 'vw';
      f.style.fontSize = (9 + Math.random() * 12) + 'px';
      f.style.opacity = (0.55 + Math.random() * 0.45).toFixed(2);
      f.style.setProperty('--sn-dx', ((Math.random() - 0.5) * 120).toFixed(0) + 'px');
      f.style.animationDuration = dur.toFixed(1) + 's';
      f.style.animationDelay = (Math.random() * 3).toFixed(1) + 's';
      document.body.appendChild(f);
      (function (el, ms) { setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, ms); })(f, (dur + 3.5) * 1000);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
