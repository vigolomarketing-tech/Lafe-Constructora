// Lafe Constructora — arma la página desde CONFIG (data.js)
const C = window.CONFIG;
const $ = (s, el = document) => el.querySelector(s);
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const money = (n) => '$ ' + Number(n).toLocaleString('es-AR', { maximumFractionDigits: 0 });
const icon = (n) => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

document.documentElement.classList.add('js');

// Cambios guardados desde el panel (admin.html). En la web entregada vienen de la base de datos.
try {
  const ov = JSON.parse(localStorage.getItem('lafe_ov') || '{}');
  C.modelos.forEach((m) => Object.assign(m, ov.modelos?.[m.id] || {}));
  C.promos.forEach((p) => Object.assign(p, ov.promos?.[p.id] || {}));
} catch (e) { /* sin cambios guardados */ }

const root = document.documentElement.style;
for (const [k, v] of Object.entries(C.colores)) root.setProperty('--' + k, v);

const waLink = (msg) => `https://wa.me/${C.contacto.whatsapp}?text=${encodeURIComponent(msg || C.contacto.mensajeWhatsapp)}`;
document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLink(a.dataset.msg); a.target = '_blank'; });

// Textos
$('#hero-titulo').innerHTML = C.hero.titulo;
$('#hero-texto').textContent = C.hero.texto;
$('#hero-chips').innerHTML = C.confianza.map((c) => `<li>${icon('check')} ${esc(c.titulo)}</li>`).join('');
$('#trust').innerHTML = C.confianza.map((c) => `<div class="trust-item reveal"><div class="ico">${icon(c.icono)}</div><div><b>${esc(c.titulo)}</b><span>${esc(c.texto)}</span></div></div>`).join('');
$('#why').innerHTML = C.beneficios.map((b) => `<article class="why reveal"><div class="ico ${b.color}">${icon(b.icono)}</div><h3>${esc(b.titulo)}</h3><p>${esc(b.texto)}</p></article>`).join('');
$('#steps').innerHTML = C.pasos.map((p) => `<li class="step reveal"><h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p></li>`).join('');
$('#reviews').innerHTML = C.resenas.map((r) => `<blockquote class="review reveal" style="margin:0">${icon('quote')}<div class="stars" aria-label="5 estrellas">★★★★★</div><p>“${esc(r.texto)}”</p><footer>— ${esc(r.autor)}</footer></blockquote>`).join('');
$('#faq').innerHTML = C.faq.map((f) => `<details class="reveal"><summary>${esc(f.p)} ${icon('chev')}</summary><p>${esc(f.r)}</p></details>`).join('');
$('#fb-count').textContent = C.contacto.facebookSeguidores.toLocaleString('es-AR');
for (const id of ['fb-link', 'foot-fb']) $('#' + id).href = C.contacto.facebook;
for (const id of ['ig-link', 'foot-ig']) $('#' + id).href = C.contacto.instagram;
$('#aviso-precios').textContent = C.avisoPrecios;
$('#year').textContent = new Date().getFullYear();

const c = C.contacto;
$('#contact-list').innerHTML = [
  ['pin', `${esc(c.direccion)}`],
  ['clock', esc(C.atencion)],
  ['phone', `<a href="tel:${c.telefonoLink}">${esc(c.telefono)}</a>`],
  ['mail', `<a href="mailto:${c.email}">${esc(c.email)}</a>`],
  ['ig', `<a href="${c.instagram}" target="_blank" rel="noopener">@lafe_constructora_</a>`],
].map(([i, t]) => `<li>${icon(i)}<span>${t}</span></li>`).join('');
$('#map').src = c.mapsEmbed;
$('#map-link').href = c.mapsLink;

// Promociones
$('#promos').innerHTML = C.promos.map((p) => `
  <article class="promo reveal">
    <span class="tag">Promoción</span>
    <h3>${esc(p.titulo)}</h3>
    <p>${esc(p.detalle)}</p>
    <div class="big">${money(p.precio)}<small>${esc(p.nota)}</small></div>
    <a data-wa-promo="${p.id}" href="#" target="_blank" rel="noopener">Quiero esta promo →</a>
  </article>`).join('');
document.querySelectorAll('[data-wa-promo]').forEach((a) => {
  const p = C.promos.find((x) => x.id === a.dataset.waPromo);
  a.href = waLink(`¡Hola! Me interesa la promo "${p.titulo}" (${money(p.precio)}). ¿Me pasan más información?`);
});

// Modelos: tarjetas deslizables + visor 3D
let cur = C.modelos[1] || C.modelos[0];
let curM2 = cur.medidaInicial;
let viewer = null;
const tabs = $('#model-tabs');
tabs.innerHTML = C.modelos.map((m) => `<button class="tab" role="tab" data-id="${m.id}" aria-selected="false"><img src="${m.foto}" alt="" width="320" height="240" loading="lazy">${esc(m.nombre)}</button>`).join('');
$('#form-modelo').innerHTML = '<option value="">Todavía no sé</option>' + C.modelos.map((m) => `<option>${esc(m.nombre)}</option>`).join('');

function renderInfo() {
  const precio = cur.precio ? `<div class="price">${money(cur.precio)}<small>Precio de referencia</small></div>` : `<div class="price">Pedí tu presupuesto<small>Sin cargo y sin compromiso</small></div>`;
  $('#model-info').innerHTML = `
    <h3>${esc(cur.nombre)}</h3>
    <p>${esc(cur.texto)}</p>
    <div class="sizes-label">Elegí los metros cuadrados</div>
    <div class="sizes" role="group" aria-label="Metros cuadrados">${cur.medidas.map((s) => `<button class="size" aria-pressed="${s === curM2}" data-m2="${s}">${s} m²</button>`).join('')}</div>
    <ul class="specs"><li>${icon('check')}${esc(cur.ambientes)}</li><li>${icon('check')}Entrega en obra gris</li><li>${icon('check')}Contado o financiada</li></ul>
    ${precio}
    <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(`¡Hola! Me interesa el modelo "${cur.nombre}" de ${curM2} m². ¿Me pasan el presupuesto?`)}">${icon('wa')} Consultar este modelo</a>`;
  $('#model-info').querySelectorAll('.size').forEach((b) => b.addEventListener('click', () => { curM2 = +b.dataset.m2; renderInfo(); if (viewer) viewer.setModel(cur.tipo, curM2); }));
}

function select(id, scroll) {
  cur = C.modelos.find((m) => m.id === id);
  curM2 = cur.medidaInicial;
  tabs.querySelectorAll('.tab').forEach((t) => {
    const on = t.dataset.id === id;
    t.setAttribute('aria-selected', on);
    if (on && scroll) t.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  });
  const poster = $('#model-poster');
  poster.src = cur.foto;
  poster.alt = `${cur.nombre}, modelo 3D`;
  renderInfo();
  if (viewer) viewer.setModel(cur.tipo, curM2);
}
tabs.addEventListener('click', (e) => { const t = e.target.closest('.tab'); if (t) select(t.dataset.id, true); });
select(cur.id, false);

// 3D: se carga después de que la página ya se ve, así no frena el celular
async function start3D() {
  try {
    const { createViewer } = await import('./house3d.js');
    const gal = C.modelos.find((m) => m.id === 'galeria') || C.modelos[0];
    const hero = createViewer($('#hero-canvas'), { kind: gal.tipo, m2: 84, yaw: -0.6 });
    $('.hero-stage').classList.add('is-ready');
    const io = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      viewer = createViewer($('#model-canvas'), { kind: cur.tipo, m2: curM2, yaw: -0.5 });
      $('.viewer-stage').classList.add('is-ready');
    }, { rootMargin: '400px' });
    io.observe($('.viewer'));
    void hero;
  } catch (err) {
    console.warn('3D no disponible, se muestran las imágenes', err);
  }
}
('requestIdleCallback' in window ? requestIdleCallback : (f) => setTimeout(f, 400))(start3D, { timeout: 1500 });

// Formulario → WhatsApp
$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, d = new FormData(f);
  const nombre = (d.get('nombre') || '').trim();
  if (!nombre) { f.nombre.focus(); f.nombre.placeholder = 'Escribí tu nombre'; return; }
  const lineas = [
    '¡Hola! Quiero pedir un presupuesto:',
    `• Nombre: ${nombre}`,
    d.get('localidad') ? `• Localidad del terreno: ${d.get('localidad').trim()}` : '',
    d.get('modelo') ? `• Modelo: ${d.get('modelo')}` : '',
    `• Forma de pago: ${d.get('pago')}`,
    `• Terreno propio: ${d.get('terreno') ? 'Sí' : 'Todavía no'}`,
    d.get('mensaje') ? `• Mensaje: ${d.get('mensaje').trim()}` : '',
  ].filter(Boolean).join('\n');
  window.open(waLink(lineas), '_blank', 'noopener');
});

// Menú celular
const burger = $('#burger'), nav = $('#nav');
const setMenu = (open) => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.firstElementChild.firstElementChild.setAttribute('href', open ? '#i-close' : '#i-menu'); };
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

// Aparecer al hacer scroll
const rev = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); rev.unobserve(x.target); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((n) => rev.observe(n));

// Contador "+50"
const cnt = $('[data-count]');
if (cnt && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const goal = +cnt.dataset.count; cnt.textContent = '0';
  new IntersectionObserver(([x], o) => {
    if (!x.isIntersecting) return; o.disconnect();
    const t0 = performance.now();
    (function tick(t) { const p = Math.min((t - t0) / 1200, 1); cnt.textContent = Math.round(goal * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); })(t0);
  }, { threshold: 0.6 }).observe(cnt);
}
