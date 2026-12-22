(() => {
  "use strict";
  const E = window.EVENTO, $ = (id) => document.getElementById(id), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const texto = (id, t) => { const el = $(id); el.textContent = t; return el; };
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const html = document.documentElement;
  const animar = html.classList.contains("anim") && !!window.gsap && !!window.ScrollTrigger;
  if (!animar) html.classList.remove("anim"); else gsap.registerPlugin(ScrollTrigger);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  // ---------- Datos ----------
  const codigo = new URLSearchParams(location.search).get("i");
  const invitado = (E.invitados || []).find((g) => g.codigo === codigo) || null;
  const varios = !!invitado && invitado.lugares > 1;
  const [novia, novio] = E.novios;
  document.title = `${novia} & ${novio} · Nuestra boda`;
  if (invitado) { texto("para", `Para ${invitado.nombre}`).hidden = false; texto("reservados", varios ? `Reservamos ${invitado.lugares} lugares para ustedes.` : "Reservamos un lugar para ti.").hidden = false; }
  texto("aviso-frase", E.puertas || ""); if (invitado) texto("aviso-nombre", invitado.nombre).hidden = false;
  texto("lema-texto", E.apertura); texto("novia", novia); texto("novio", novio); texto("mensaje", varios ? E.mensaje.replace("te invitamos", "los invitamos") : E.mensaje);
  texto("fecha-corta", E.fechaTexto.replace(/^\S+\s/, "")); texto("d-fecha", E.fechaTexto); texto("d-hora", E.horaTexto);
  texto("d-ceremonia", E.ceremonia); texto("d-recepcion", E.recepcion); texto("d-direccion", E.direccion);
  texto("despedida", E.despedida); $("firma").append(novia, Object.assign(document.createElement("i"), { textContent: "&" }), novio);
  $("btn-mapa").href = E.mapa || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${E.recepcion}, ${E.direccion}`)}`;

  // ---------- Secciones ----------
  const crear = (tag, clase, t) => { const el = document.createElement(tag); if (clase) el.className = clase; if (t != null) el.textContent = t; return el; };
  const quitar = (id) => $(id).remove();
  const inicio = new Date(E.inicio), fin = new Date(E.fin || +inicio + 288e5);
  function ponerFoto(img, f, sizes) {
    if (!f.startsWith("photo-")) { img.src = f; return; }
    const u = (w) => `https://images.unsplash.com/${f}?auto=format&fit=crop&crop=faces,entropy&ar=3:4&w=${w}&q=75`;
    img.srcset = [400, 700, 1000].map((w) => `${u(w)} ${w}w`).join(", "); img.sizes = sizes; img.src = u(700);
  }
  const utc = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  $("btn-cal").href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`Boda de ${novia} y ${novio}`)}&dates=${utc(inicio)}/${utc(fin)}&location=${encodeURIComponent(`${E.recepcion}, ${E.direccion}`)}`;

  if (E.historia) { texto("historia-texto", E.historia.texto); const f = $("historia-foto"); f.alt = `${novia} y ${novio}`; ponerFoto(f, E.historia.foto, "(min-width: 760px) 380px, 74vw"); } else quitar("historia");

  if ((E.familia || []).length) E.familia.forEach((g) => { const d = crear("div", "aparece"); d.append(crear("dt", "", g.titulo)); g.nombres.forEach((n) => d.append(crear("dd", "", n))); $("padres").append(d); }); else quitar("familia");

  // el mes completo, con un corazón en el gran día
  const CORAZON = '<svg viewBox="0 0 32 29" aria-hidden="true"><path d="M16 27.4C7.4 20.6 1.6 15.4 1.6 9.2 1.6 4.9 4.9 1.6 9 1.6c2.9 0 5.5 1.6 7 4.2 1.5-2.6 4.1-4.2 7-4.2 4.1 0 7.4 3.3 7.4 7.6 0 6.2-5.8 11.4-14.4 18.2z"/></svg>';
  (() => {
    const [y, m, d] = E.inicio.slice(0, 10).split("-").map(Number), uno = new Date(Date.UTC(y, m - 1, 1)), hueco = (uno.getUTCDay() + 6) % 7, total = new Date(Date.UTC(y, m, 0)).getUTCDate();
    texto("cal-mes", new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric", timeZone: "UTC" }).format(uno).replace(/^./, (l) => l.toUpperCase()));
    ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"].forEach((n) => $("cal-dias").append(crear("small", "", n)));
    for (let i = 1; i <= total; i++) { const b = crear("b", i === d ? "boda" : "", i); if (i === 1) b.style.gridColumn = hueco + 1; if (i === d) { b.insertAdjacentHTML("beforeend", CORAZON); b.setAttribute("aria-label", `${d}, día de la boda`); } $("cal-dias").append(b); }
  })();

  if ((E.programa || []).length) E.programa.forEach((p) => {
    const li = crear("li", "aparece"), t = crear("div"), k = crear("i"); k.innerHTML = CORAZON;
    t.append(crear("p", "hora", p.hora), crear("h3", "", p.titulo)); if (p.texto) t.append(crear("p", "nota", p.texto));
    li.append(t, k); $("programa-lista").append(li);
  }); else quitar("programa");

  if (E.vestimenta) { texto("vest-tipo", E.vestimenta.tipo); texto("vest-texto", E.vestimenta.texto); (E.vestimenta.colores || []).forEach((k) => { const s = crear("i"); s.innerHTML = CORAZON; s.style.color = k; $("vest-colores").append(s); }); } else quitar("vestimenta");

  if ((E.galeria || []).length) E.galeria.forEach((f, i) => { const g = crear("figure", "arco-foto aparece"), im = crear("img"); im.loading = "lazy"; im.alt = `Fotografía ${i + 1} de ${novia} y ${novio}`; ponerFoto(im, f, "(min-width: 760px) 330px, 80vw"); g.append(im); $("fotos").append(g); }); else quitar("galeria");

  if (E.regalos) {
    texto("regalos-texto", E.regalos.texto);
    (E.regalos.mesas || []).forEach((m) => {
      const t = crear("article", "mesa aparece"), n = crear("p", "mesa-num", "Número de evento "), v = crear("a", "btn lleno", "Ver mesa de regalos"), k = crear("button", "enlace", "Copiar número");
      n.append(crear("b", "", m.numero)); v.href = m.url; v.target = "_blank"; v.rel = "noopener"; k.type = "button";
      k.addEventListener("click", async () => { try { await navigator.clipboard.writeText(m.numero); k.textContent = "Número copiado"; } catch { k.textContent = "Mantén presionado el número para copiarlo"; } setTimeout(() => { k.textContent = "Copiar número"; }, 2400); });
      t.append(crear("h3", "", m.tienda), n, v, k); $("mesas").append(t);
    });
    if (E.regalos.sobres) { const t = crear("article", "mesa sobres aparece"); t.append(crear("h3", "", "Lluvia de sobres"), crear("p", "", E.regalos.sobres)); $("mesas").append(t); }
  } else quitar("regalos");

  // los nombres largos se ajustan al ancho del arco
  const ajustar = () => { const n = $("nombres"); n.style.fontSize = ""; const ancho = Math.max(...$$("span", n).map((s) => s.offsetWidth)); if (ancho > n.clientWidth) n.style.fontSize = `${parseFloat(getComputedStyle(n).fontSize) * n.clientWidth / ancho}px`; };
  document.fonts.ready.then(ajustar); addEventListener("resize", ajustar);

  // ---------- Cuenta regresiva ----------
  function tic() {
    const r = inicio - Date.now();
    if (r <= 0) { texto("cuenta-titulo", "¡Llegó el gran día!"); $("reloj").hidden = true; return; }
    const s = Math.floor(r / 1000), dd = (n) => String(n).padStart(2, "0");
    texto("c-dias", Math.floor(s / 86400)); texto("c-horas", dd(Math.floor(s / 3600) % 24)); texto("c-min", dd(Math.floor(s / 60) % 60)); texto("c-seg", dd(s % 60));
    setTimeout(tic, 1000 - (Date.now() % 1000) + 5);
  }
  tic();

  // ---------- Pétalos ----------
  const petalos = (() => {
    const cv = $("petalos"), x = cv.getContext("2d"), fotos = [1, 2, 3].map((k) => Object.assign(new Image(), { src: `arte/petalo-${k}.webp` }));
    // la sombra se dibuja una sola vez por pétalo
    const sellos = []; fotos.forEach((im, k) => im.addEventListener("load", () => { const c = document.createElement("canvas"), g = c.getContext("2d"); c.width = c.height = 96; g.shadowColor = "rgba(120,92,50,.45)"; g.shadowBlur = 9; g.drawImage(im, 12, 12, 72, 72); sellos[k] = c; }));
    let W, H, l = [], vivo = false, meta = 0, antes = 0;
    const medir = () => { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
    const nuevo = (arriba) => { const z = Math.random(); return { x: Math.random() * W, y: arriba ? -40 : Math.random() * H, z, t: 9 + z * z * 24, v: 20 + z * 42, f: Math.random() * 6.3, g: Math.random() * 6.3, w: 0.5 + Math.random() * 0.9, i: (Math.random() * 3) | 0 }; };
    function paso(t) {
      if (!vivo) return; const dt = Math.min(0.06, (t - antes) / 1000 || 0); antes = t; x.clearRect(0, 0, W, H);
      if (l.length < meta && Math.random() < dt * 5) l.push(nuevo(true));
      l = l.filter((p) => { p.y += p.v * dt; p.f += dt * p.w; p.g += dt * p.w * 0.8; p.x += Math.sin(p.f) * 16 * dt * (0.5 + p.z);
        if (p.y > H + 40) { if (l.length > meta) return false; Object.assign(p, nuevo(true)); }
        const im = sellos[p.i]; if (im) { x.save(); x.globalAlpha = 0.6 + 0.4 * p.z; x.translate(p.x, p.y); x.rotate(p.g); x.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(p.f * 1.1))); x.drawImage(im, -p.t * 0.67, -p.t * 0.67, p.t * 1.33, p.t * 1.33); x.restore(); }
        return true; });
      requestAnimationFrame(paso);
    }
    addEventListener("resize", medir); medir();
    document.addEventListener("visibilitychange", () => { if (vivo && !document.hidden) antes = performance.now(); });
    return { cantidad(n, yaCayendo) { meta = n; if (yaCayendo) while (l.length < n) l.push(nuevo(false)); if (!vivo) { vivo = true; antes = performance.now(); requestAnimationFrame(paso); } } };
  })();

  // ---------- Página ----------
  // el jardín deja de ser una pantalla fija y se vuelve la portada
  function entrar() {
    document.body.classList.remove("bloqueado"); $("intro").classList.add("viva"); scrollTo(0, 0);
    if (!animar) return;
    ScrollTrigger.batch(".aparece", { start: "top 90%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: "power2.out", stagger: { amount: Math.min(0.6, els.length * 0.14) }, overwrite: "auto" }) });
    const ancha = innerWidth > 700;
    ScrollTrigger.create({ trigger: "#intro", start: "top top", end: "bottom top", onLeave: () => { $("intro").classList.add("lejos"); petalos.cantidad(ancha ? 14 : 7); }, onEnterBack: () => { $("intro").classList.remove("lejos"); petalos.cantidad(ancha ? 40 : 22); } });
    gsap.to("#cuadro", { yPercent: 9, scale: 1.07, ease: "none", scrollTrigger: { trigger: "#intro", start: "top top", end: "bottom top", scrub: 0.5 } });
    gsap.to(".detalles .bosque", { yPercent: 7, ease: "none", scrollTrigger: { trigger: ".detalles", start: "top bottom", end: "bottom top", scrub: 0.6 } });
    $$(".con-ovalo").forEach((s) => { // las flores se mecen un poco con el recorrido
      gsap.fromTo($$(".ba", s), { y: 26, scaleX: 0.97 }, { y: 0, scaleX: 1, ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "top 25%", scrub: 0.8 } });
      gsap.fromTo($$(".bb", s), { y: -26, scaleX: 0.97 }, { y: 0, scaleX: 1, ease: "none", scrollTrigger: { trigger: s, start: "bottom bottom", end: "bottom 45%", scrub: 0.8 } });
    });
    gsap.from(".boda svg", { scale: 0, duration: 1.1, ease: "back.out(1.8)", scrollTrigger: { trigger: "#cal-dias", start: "top 65%" } });
    gsap.fromTo("#programa-lista", { "--linea": 0 }, { "--linea": 1, ease: "none", scrollTrigger: { trigger: "#programa-lista", start: "top 75%", end: "bottom 65%", scrub: 0.5 } });
    gsap.fromTo(".cierre-arco", { scale: 0.92 }, { scale: 1.05, ease: "none", scrollTrigger: { trigger: ".cierre", start: "top bottom", end: "bottom bottom", scrub: 0.6 } });
    ScrollTrigger.refresh();
  }

  // ---------- Apertura ----------
  // Luz de cada vela, colocada sobre la foto del jardín
  [[41.2,75,13.5],[43.1,84.5,13.8],[40.3,79.8,12.7],[44.8,88.5,13],[58.3,77.2,13.1],[56.6,86.8,13.7],[59.2,81,12.4],[54.6,88.7,12.8],[43.3,73.7,10.6],[56.7,71.2,10.3],[45.1,78.4,10.2],[55.1,80.6,10.8],[45.8,67.2,7],[54,65.6,6.9],[47.7,69.5,6.6],[52.1,69.8,6.5]]
    .forEach(([l, t, a]) => { const i = document.createElement("i"); i.style.cssText = `left:${l}%;top:${t}%;width:${a}%;margin:${-a / 2}%`; document.querySelector(".c-velas").append(i); });

  const abrir = $("abrir");
  $("otra-vez").addEventListener("click", () => location.reload());
  if (!animar) {
    abrir.addEventListener("click", () => { $("fachada").remove(); abrir.remove(); $("intro").classList.add("abierta"); entrar(); });
  } else {
    const alto = $("cuadro").offsetHeight, angosto = innerWidth / alto < 0.8, cierre = angosto ? 1.14 : 1.26;
    // la cámara empieza pegada a las puertas: escala -> distancia dentro de la perspectiva
    const cerca = Math.min(1.3, Math.max(1.17, innerWidth / (alto * 0.457))), z = (s) => alto * 1.6 * (1 - 1 / s);
    gsap.set(".c-guirnalda", { z: alto * 0.035, scale: 0.98 });
    gsap.set("#fachada", { z: z(cerca) });
    gsap.set("#lema > *", { opacity: 0, y: 16 }); gsap.set("#aviso", { opacity: 0 });
    const lista = Promise.race([Promise.all($$("#fachada img").map((i) => i.decode().catch(() => {}))), espera(5000)]);
    // al llegar, las puertas ceden un poco y se asoma la luz
    const asomo = gsap.timeline({ paused: true })
      .to(".gira", { rotationY: 19, duration: 2.6, ease: "power2.inOut" }, 0.7)
      .to("#aviso", { opacity: 1, duration: 1.2, ease: "power1.out" }, 1.3)
      .add(() => petalos.cantidad(innerWidth > 700 ? 14 : 9), 1.2);
    lista.then(() => asomo.play());

    const tl = gsap.timeline({ paused: true });
    // las puertas giran sobre sus bisagras, hacia el jardín
    tl.to("#aviso", { opacity: 0, duration: 0.6 }, 0)
      .fromTo(".sombra", { opacity: 0 }, { opacity: 0.55, duration: 4.6, ease: "power1.inOut" }, 0)
      .to(".gira", { rotationY: 86, duration: 4.8, ease: "power2.inOut", stagger: 0.1 }, 0)
      .fromTo(".luz", { opacity: 1 }, { opacity: 0.4, duration: 5, ease: "power1.inOut" }, 0.8)
      .add(() => petalos.cantidad(innerWidth > 700 ? 46 : 26), 1.4)
    // el invitado camina: cruza el umbral y se acerca al arco
      .to("#fachada", { z: alto * 1.32, duration: 5, ease: "power2.in" }, 2.2)
      .set("#fachada", { display: "none" }, 7.2)
      .fromTo(".c-fondo", { scale: 1 }, { scale: 1.06, duration: 7.6, ease: "power1.inOut" }, 1.4)
      .fromTo(".c-medio", { scale: 1 }, { scale: cierre * 0.98, duration: 7.6, ease: "power1.inOut" }, 1.4)
      .fromTo(".c-arco, .c-velas", { scale: 0.94 }, { scale: cierre, duration: 7.6, ease: "power1.inOut" }, 1.4)
      .fromTo(".c-cerca", { scale: 0.9 }, { scale: angosto ? 1.12 : 1.4, duration: 7.6, ease: "power1.inOut" }, 1.4)
      .set("#lema", { visibility: "visible" }, 7.5)
      .to("#lema > *", { opacity: 1, y: 0, duration: 1.4, ease: "power2.out", stagger: 0.3 }, 7.5)
      .add(entrar, 8.8);
    window.APERTURA = tl;
    abrir.addEventListener("click", async () => { abrir.disabled = true; abrir.style.pointerEvents = "none"; await lista; asomo.kill(); tl.invalidate().play(); setTimeout(() => abrir.remove(), 600); }, { once: true });
  }

  // ---------- Confirmación ----------
  const form = $("form"), nombre = $("f-nombre"), acomp = $("f-acomp"), gracias = $("gracias");
  const clave = (c) => `rsvp:${E.id}:${c}`;
  const miClave = () => (invitado ? clave(invitado.codigo) : localStorage.getItem(clave("yo")));
  const leer = () => { try { return JSON.parse(localStorage.getItem(miClave())); } catch { return null; } };
  async function guardar(r) {
    const k = miClave() || clave(`libre:${Date.now().toString(36)}${crypto.getRandomValues(new Uint32Array(2)).join("").slice(0, 12)}`);
    if (E.rsvpEndpoint) {
      const res = await fetch(E.rsvpEndpoint, { method: "POST", body: JSON.stringify({ evento: E.id, libreId: invitado ? "" : k.split(":libre:")[1], ...r, bebidas: r.bebidas.join(", ") }) });
      const j = await res.json().catch(() => null);
      if (!res.ok || !j || !j.ok) throw new Error((j && j.error) || `HTTP ${res.status}`);
    }
    if (!invitado) localStorage.setItem(clave("yo"), k);
    localStorage.setItem(k, JSON.stringify(r));
  }
  const maximo = invitado ? invitado.lugares - 1 : E.maxAcompanantesGeneral;
  for (let n = 0; n <= maximo; n++) acomp.append(new Option(n === 0 ? "Sin acompañantes" : n === 1 ? "1 acompañante" : `${n} acompañantes`, n));
  if (invitado) {
    nombre.value = invitado.nombre; nombre.readOnly = true; acomp.value = String(maximo);
    if (varios) { texto("op-si", "Sí, ahí estaremos"); texto("op-no", "No podremos asistir"); texto("ayuda-acomp", `Tienen ${invitado.lugares} lugares reservados en total.`); }
  }
  texto("rsvp-limite", `Te agradeceremos confirmar antes del ${E.confirmarAntesDe}.`);
  (E.bebidas || []).forEach((b) => { const l = crear("label", "bebida"), i = crear("input"); i.type = "checkbox"; i.name = "bebida"; i.value = b; l.append(i, crear("span", "", b)); $("bebidas").append(l); });
  const campos = () => { const no = form.va.value !== "si"; $("campo-restr").hidden = no; $("campo-bebidas").hidden = no || !(E.bebidas || []).length; $("campo-acomp").hidden = form.va.value !== "si" || maximo === 0; if (animar) ScrollTrigger.refresh(); };
  const error = (campo, id, msg) => { texto(id, msg); campo.classList.toggle("invalido", !!msg); };
  form.addEventListener("change", (e) => { if (e.target.name === "va") { campos(); error(e.target.closest(".campo"), "e-va", ""); } });
  nombre.addEventListener("input", () => error(nombre.closest(".campo"), "e-nombre", ""));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const n = nombre.value.trim().replace(/\s+/g, " "), va = form.va.value; let primero = null;
    if (n.length < 3) { error(nombre.closest(".campo"), "e-nombre", "Escribe tu nombre completo."); primero = nombre; }
    if (!va) { error(form.querySelector("fieldset"), "e-va", "Elige si podrás acompañarnos."); primero ??= form.querySelector('[name="va"]'); }
    if (primero) return primero.focus();
    const a = va === "si" ? Number(acomp.value || 0) : 0, b = $("enviar");
    const r = { codigo: invitado ? invitado.codigo : null, nombre: n, va, acompanantes: a, cuantos: va === "si" ? 1 + a : 0, bebidas: va === "si" ? $$('input[name="bebida"]:checked', form).map((i) => i.value) : [], restricciones: va === "si" ? $("f-restr").value.trim() : "", fecha: new Date().toISOString() };
    b.disabled = true; b.textContent = "Enviando…"; texto("e-envio", "");
    try { await Promise.all([guardar(r), espera(500)]); mostrar(r, true); }
    catch { texto("e-envio", "No pudimos enviar tu respuesta. Revisa tu conexión e inténtalo de nuevo."); }
    finally { b.disabled = false; b.textContent = "Enviar respuesta"; }
  });
  function mostrar(r, nuevo) {
    form.hidden = true; gracias.hidden = false;
    texto("gracias-titulo", r.va !== "si" ? "Te vamos a extrañar" : /^familia/i.test(r.nombre) ? "¡Gracias, familia!" : `¡Gracias, ${/ y /.test(r.nombre) ? r.nombre : r.nombre.split(" ")[0]}!`);
    texto("gracias-texto", r.va !== "si" ? "Gracias por avisarnos." : r.cuantos === 1 ? `Tu lugar está confirmado. Nos vemos en ${E.recepcion}.` : `Confirmaste ${r.cuantos} lugares. Nos vemos en ${E.recepcion}.`);
    if (nuevo) { gracias.focus({ preventScroll: true }); if (animar) gsap.from(gracias.children, { opacity: 0, y: 14, duration: 0.9, ease: "power2.out", stagger: 0.12 }); }
    if (animar) ScrollTrigger.refresh();
  }
  $("cambiar").addEventListener("click", () => {
    const r = leer(); gracias.hidden = true; form.hidden = false;
    if (r) { if (!invitado) nombre.value = r.nombre; form.querySelector(`[name="va"][value="${r.va}"]`).checked = true; acomp.value = String(Math.min(r.acompanantes || 0, maximo)); $("f-restr").value = r.restricciones || ""; $$('input[name="bebida"]', form).forEach((i) => { i.checked = (r.bebidas || []).includes(i.value); }); }
    campos();
  });
  const previa = leer(); if (previa) mostrar(previa, false);
})();
