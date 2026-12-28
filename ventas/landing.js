// Plantilla de páginas de venta. Cada página define window.L antes de cargar este archivo.
// ====== EDITA AQUÍ ======
const WHATSAPP = "59170576711"; // tu número con código de país, sin + ni espacios
// ========================
(function () {
  const L = window.L;
  const wa = t => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t);
  const msg = "Hola LagartoComputer, vi su anuncio y me interesa: " + L.servicio;
  document.body.innerHTML = `
<div class="top"><div class="in"><a class="brand" href="../index.html">🦎 LagartoComputer</a><a class="btn" style="margin:0;padding:10px 18px" href="${wa(msg)}">Cotizar gratis</a></div></div>

<section class="band deep">
  <div class="in" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:40px;align-items:center">
    <div>
      <span class="tag">${L.tag}</span>
      <h1>${L.titulo}</h1>
      <p style="font-size:20px">${L.sub}</p>
      <a class="btn" href="${wa(msg)}">Quiero mi cotización gratis</a>
      <p style="font-size:14px;margin-top:12px">Te respondemos el mismo día por WhatsApp.</p>
    </div>
    <div style="font-size:min(42vw,200px);text-align:center;line-height:1">${L.emoji}</div>
  </div>
</section>

<section class="band">
  <div class="in">
    <h2>¿Te pasa esto?</h2>
    <div class="grid">${L.dolores.map(d => `<div class="card"><div class="ico">😩</div><p>${d}</p></div>`).join('')}</div>
  </div>
</section>

<section class="band lime">
  <div class="in">
    <h2>Lo que te entregamos</h2>
    <div class="grid">${L.beneficios.map(([i, t, d]) => `<div class="card"><div class="ico">${i}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </div>
</section>

<section class="band">
  <div class="in" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:40px;align-items:center">
    <div>
      <h2>Precio claro, sin sorpresas</h2>
      <p class="old">${L.antes || ''}</p>
      <div class="new">${L.precio}</div>
      <p>${L.plazo}</p>
      <ul class="check">${L.incluye.map(x => `<li>${x}</li>`).join('')}</ul>
      <a class="btn coral" href="${wa(msg)}">Empezar ahora</a>
    </div>
    <div class="faq">
      <h2>Preguntas frecuentes</h2>
      ${L.faq.map(([q, a]) => `<details><summary>${q}</summary><p style="margin:10px 0 0">${a}</p></details>`).join('')}
    </div>
  </div>
</section>

<section class="band deep" style="text-align:center">
  <div class="in">
    <h2>${L.cierre}</h2>
    <p style="margin-inline:auto">La primera reunión es gratis y sin compromiso.<br>📱 <a href="https://wa.me/59170576711"><b>70576711</b></a> · <a href="https://wa.me/59175879770"><b>75879770</b></a></p>
    <a class="btn" href="${wa(msg)}">Escribir por WhatsApp</a>
    <a class="btn" style="background:#ffffff1f;color:#fff" href="../index.html#portafolio">Ver ejemplos</a>
  </div>
</section>

<footer>© 2026 LagartoComputer · <a href="../index.html">Sitio principal</a> · <a href="promo.html">Promoción vigente</a></footer>
<a class="wa" href="${wa(msg)}" aria-label="WhatsApp">💬</a>`;
})();
