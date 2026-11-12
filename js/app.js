/* =========================================================
   Consultorio Odontológico Bahiense · app.js
   Llena la página con config.js (datos y textos) y maneja:
   barra, tratamientos con su foto, escáner, consultorios,
   testimonios, equipo, formulario de turnos (arma el mensaje
   de WhatsApp), contacto y modo muestra.
   ========================================================= */
(function () {
  "use strict";

  const C = window.CONFIG;
  const T = C.textos;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const params = new URLSearchParams(location.search);

  // Modo muestra: config.modoMuestra = true, o ?muestra en la dirección
  const muestra = C.modoMuestra === true || params.has("muestra");

  // Busca "a.b.c" en los textos · llenar() reemplaza {whatsapp}, {nombre}, etc.
  const t = (clave) => clave.split(".").reduce((o, k) => (o == null ? o : o[k]), T) ?? "";
  const llenar = (s, datos) => String(s).replace(/\{(\w+)\}/g, (m, k) => (datos && datos[k] != null ? datos[k] : m));

  const ct = C.contacto;
  const datosContacto = { whatsapp: ct.whatsappVisible };
  const waLink = (texto) => "https://wa.me/" + String(ct.whatsapp).replace(/\D/g, "") + (texto ? "?text=" + encodeURIComponent(texto) : "");

  /* ---------------------------------------------- colores desde config */
  const raiz = document.documentElement;
  const col = C.colores || {};
  [["azulMarino", "--marino"], ["azulMarino", "--tinta"], ["celeste", "--celeste"], ["azul", "--azul"], ["fondoSuave", "--fondo-suave"]]
    .forEach(([k, v]) => { if (col[k]) raiz.style.setProperty(v, col[k]); });

  /* ---------------------------------------------- fotos */
  // <img> con srcset y encuadre (pos / posMovil). Si no hay foto, nada (nunca una inventada).
  function imgHTML(f, opciones) {
    const o = opciones || {};
    if (!f || !f.src) return "";
    const pos = [f.pos ? "--pos:" + f.pos : "", f.posMovil ? "--pos-movil:" + f.posMovil : ""].filter(Boolean).join(";");
    const srcset = f.srcset ? ` srcset="${esc(f.srcset)}" sizes="${esc(o.sizes || "100vw")}"` : "";
    const carga = o.prioridad ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
    return `<img src="${esc(f.src)}"${srcset} alt="${esc(o.alt != null ? o.alt : f.alt || "")}" width="${f.w || 1000}" height="${f.h || 1000}"${pos ? ` style="${esc(pos)}"` : ""}${o.clase ? ` class="${o.clase}"` : ""} ${carga}>`;
  }

  /* ---------------------------------------------- textos sueltos */
  document.title = t("meta.titulo");
  const desc = $('meta[name="description"]'); if (desc) desc.content = t("meta.descripcion");
  $$("[data-t]").forEach((el) => { el.textContent = llenar(t(el.dataset.t), datosContacto); });
  $$("[data-t-attr]").forEach((el) => {
    el.dataset.tAttr.split(";").forEach((par) => {
      const [attr, clave] = par.split(":");
      if (attr && clave) el.setAttribute(attr.trim(), t(clave.trim()));
    });
  });

  // logo y foto de portada (si se cambian en config)
  $$("img[data-logo]").forEach((img) => { const src = (C.logo || {})[img.dataset.logo]; if (src && img.getAttribute("src") !== src) img.src = src; });
  (function () {
    const f = C.fotos.portada, img = $('img[data-foto="portada"]');
    if (!f || !img) return;
    if (img.getAttribute("src") !== f.src) { img.srcset = f.srcset || ""; img.src = f.src; }
    img.alt = f.alt || "";
    if (f.pos) img.style.setProperty("--pos", f.pos);
    if (f.posMovil) img.style.setProperty("--pos-movil", f.posMovil);
  })();

  // links de WhatsApp: el flotante y el de la portada llevan un saludo
  // y se abren en otra pestaña (en el celu, directo en la app de WhatsApp)
  $$("a[data-wa]").forEach((a) => {
    a.href = waLink(a.hasAttribute("data-wa-flotante") ? t("mensajeFlotante") : "");
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------------------------------------------- tratamientos */
  const todos = [];   // [{ id, nombre }] para el formulario
  (function () {
    const vista = $("#trat-vista"), caja = $("#trat-grupos");
    if (!caja) return;
    vista.innerHTML = C.tratamientos.map((g, i) => imgHTML(g.foto, { sizes: "40vw", alt: "", clase: i === 0 ? "activa" : "" })).join("");
    caja.innerHTML = C.tratamientos.map((g, i) => {
      const n = g.items.length;
      const items = g.items.map((it) => {
        todos.push({ id: it.id, nombre: it.nombre });
        const texto = it.partes
          ? it.partes.map(([a, b]) => `<p><b>${esc(a)}:</b> ${esc(b)}</p>`).join("")
          : `<p>${esc(it.texto)}</p>`;
        const d = it.detalle;
        const detalle = d ? `
          <details class="detalle">
            <summary>${esc(d.titulo || t("tratamientos.verDetalle"))}</summary>
            <dl class="detalle__tipos">${d.tipos.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
            <ul class="detalle__notas">${d.notas.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </details>` : "";
        return `
          <li class="item">
            <span class="item__marca" aria-hidden="true"></span>
            <div>
              <h4>${esc(it.nombre)}</h4>
              ${texto}
              ${detalle}
              <a class="item__pedir" href="#turnos" data-tratamiento="${esc(it.id)}">${esc(t("tratamientos.pedir"))}<span class="sr-only">: ${esc(it.nombre)}</span></a>
            </div>
          </li>`;
      }).join("");
      return `
        <section class="grupo${i === 0 ? " activa" : ""}" data-grupo="${i}" aria-labelledby="grupo-${i}" data-aparece>
          <figure class="grupo__foto">${imgHTML(g.foto, { sizes: "100vw" })}</figure>
          <div class="grupo__cabeza">
            <h3 id="grupo-${i}">${esc(g.grupo)}</h3>
            <span class="grupo__n">${esc(n === 1 ? t("tratamientos.cantidad1") : llenar(t("tratamientos.cantidad"), { n }))}</span>
          </div>
          ${g.intro ? `<p class="grupo__intro">${esc(g.intro)}</p>` : ""}
          <ul class="grupo__items">${items}</ul>
        </section>`;
    }).join("");

    // la foto de la izquierda muestra el grupo que estás mirando (o señalando)
    const fotos = $$("img", vista), grupos = $$(".grupo", caja);
    let actual = 0;
    const activar = (i) => {
      if (i === actual) return;
      actual = i;
      fotos.forEach((f, j) => f.classList.toggle("activa", j === i));
      grupos.forEach((g, j) => g.classList.toggle("activa", j === i));
    };
    grupos.forEach((g, i) => {
      g.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") activar(i); });
      g.addEventListener("focusin", () => activar(i));
    });
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting) activar(Number(e.target.dataset.grupo)); });
      }, { rootMargin: "-40% 0px -55% 0px" });
      grupos.forEach((g) => io.observe(g));
    }
  })();

  /* ---------------------------------------------- tecnología: escáner con pestañas */
  (function () {
    const fotos = $("#tecno-fotos"), pest = $("#tecno-pestanas");
    if (!fotos || !pest) return;
    const vistas = C.escaner || [];
    fotos.innerHTML = vistas.map((v, i) => imgHTML(v, { sizes: "(min-width: 900px) 50vw, 100vw", clase: i === 0 ? "activa" : "" })).join("");
    $$("img", fotos).forEach((img, i) => { img.id = "escaner-" + i; img.setAttribute("role", "tabpanel"); });
    pest.innerHTML = vistas.map((v, i) => `<button type="button" role="tab" id="pestana-${i}" aria-controls="escaner-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(v.nombre)}</button>`).join("");
    const botones = $$("button", pest), imgs = $$("img", fotos);
    imgs.forEach((img, i) => img.setAttribute("aria-labelledby", "pestana-" + i));
    const elegir = (i, foco) => {
      botones.forEach((b, j) => { b.setAttribute("aria-selected", String(j === i)); b.tabIndex = j === i ? 0 : -1; });
      imgs.forEach((img, j) => img.classList.toggle("activa", j === i));
      if (foco) botones[i].focus();
    };
    botones.forEach((b, i) => {
      b.addEventListener("click", () => elegir(i));
      b.addEventListener("keydown", (e) => {
        const k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (k) { e.preventDefault(); elegir((i + k + botones.length) % botones.length, true); }
      });
    });
  })();

  /* ---------------------------------------------- consultorios (el del medio, más grande) */
  (function () {
    const caja = $("#triptico");
    if (!caja) return;
    const lista = C.consultorios || [];
    const medio = Math.floor(lista.length / 2);
    caja.innerHTML = lista.map((f, i) =>
      `<figure class="${i === medio ? "centro" : "lado"}">${imgHTML(f, { sizes: i === medio ? "(min-width: 900px) 48vw, 78vw" : "(min-width: 900px) 30vw, 78vw" })}</figure>`).join("");
    // en el celu arranca mostrando el del medio
    requestAnimationFrame(() => {
      const c = $(".centro", caja);
      if (c && caja.scrollWidth > caja.clientWidth) caja.scrollLeft = c.offsetLeft - (caja.clientWidth - c.clientWidth) / 2;
    });
  })();

  /* ---------------------------------------------- testimonios: tarjetas */
  (function () {
    const caja = $("#opiniones");
    if (!caja) return;
    const lista = C.testimonios || [];
    const estrella = '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="m10 1.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z"/></svg>';
    caja.innerHTML = lista.map((x, i) => {
      const inicial = (x.nombre || "?").trim().charAt(0).toUpperCase();
      const cara = x.foto && x.foto.src
        ? `<img class="opinion__foto" src="${esc(x.foto.src)}" alt="" width="48" height="48" loading="lazy" decoding="async">`
        : `<span class="opinion__inicial" aria-hidden="true">${esc(inicial)}</span>`;
      return `
        <li class="opinion">
          <div class="opinion__estrellas" role="img" aria-label="${esc(t("testimonios.estrellas"))}">${estrella.repeat(5)}</div>
          <blockquote><p id="opinion-${i}">“${esc(x.texto)}”</p></blockquote>
          <button class="opinion__mas" type="button" aria-expanded="false" aria-controls="opinion-${i}" hidden>${esc(t("testimonios.verMas"))}</button>
          <p class="opinion__quien">${cara}<span>${esc(x.nombre)}</span></p>
        </li>`;
    }).join("");

    // "Ver más" solo en las que no entran en 4 líneas
    const tarjetas = $$(".opinion", caja);
    const medir = () => tarjetas.forEach((c) => {
      if (c.classList.contains("abierta")) return;
      const p = $("blockquote p", c);
      $(".opinion__mas", c).hidden = p.scrollHeight <= p.clientHeight + 2;
    });
    tarjetas.forEach((c) => {
      const b = $(".opinion__mas", c);
      b.addEventListener("click", () => {
        const abierta = c.classList.toggle("abierta");
        b.setAttribute("aria-expanded", String(abierta));
        b.textContent = t(abierta ? "testimonios.verMenos" : "testimonios.verMas");
      });
    });
    medir();
    if (document.fonts) document.fonts.ready.then(medir);
    addEventListener("resize", medir);

    // puntitos (solo se ven en el celu, donde es carrusel)
    const puntos = $("#opiniones-puntos");
    if (puntos && tarjetas.length > 1) {
      puntos.innerHTML = tarjetas.map((_, i) => `<button type="button" aria-label="${esc(llenar(t("testimonios.punto"), { n: i + 1 }))}" aria-current="${i === 0}"></button>`).join("");
      const botones = $$("button", puntos);
      const marcar = (n) => botones.forEach((b, j) => b.setAttribute("aria-current", String(j === n)));
      botones.forEach((b, i) => b.addEventListener("click", () => {
        caja.scrollTo({ left: tarjetas[i].offsetLeft - caja.offsetLeft - parseFloat(getComputedStyle(caja).scrollPaddingLeft || 0), behavior: reduce.matches ? "auto" : "smooth" });
      }));
      let cola = false;
      caja.addEventListener("scroll", () => {
        if (cola) return;
        cola = true;
        requestAnimationFrame(() => {
          cola = false;
          const fin = caja.scrollLeft + caja.clientWidth >= caja.scrollWidth - 4;
          let n = 0, mejor = Infinity;
          tarjetas.forEach((c, j) => { const d = Math.abs(c.offsetLeft - caja.offsetLeft - caja.scrollLeft); if (d < mejor) { mejor = d; n = j; } });
          marcar(fin ? tarjetas.length - 1 : n);
        });
      }, { passive: true });
    }

    const g = C.google, link = $("#opiniones-google");
    if (g && g.link && link) { $("a", link).href = g.link; link.hidden = false; }
  })();

  /* ---------------------------------------------- equipo */
  (function () {
    const caja = $("#equipo-grilla");
    if (!caja) return;
    const tintes = [
      ["var(--celeste)", "var(--marino)"], ["var(--marino)", "#fff"], ["var(--azul)", "#fff"], ["var(--fondo-suave)", "var(--marino)"]
    ];
    caja.innerHTML = (C.equipo || []).map((m, i) => {
      const [fondo, frente] = tintes[i % tintes.length];
      const foto = m.foto && m.foto.src
        ? imgHTML(m.foto, { alt: m.nombre, sizes: "(min-width: 700px) 25vw, 50vw" })
        : `<span class="miembro__diente" aria-hidden="true"></span><span class="miembro__aviso">${esc(t("equipo.sinFoto"))}</span>`;
      return `
        <li class="miembro" data-aparece style="--i:${i}">
          <div class="miembro__foto" style="--tinte:${fondo};--sobre-tinte:${frente}">${foto}</div>
          <p class="miembro__nombre${m.nombre ? "" : " falta"}">${esc(m.nombre || t("equipo.sinNombre"))}</p>
          <p class="miembro__rol">${esc(m.especialidad)}</p>
        </li>`;
    }).join("");
  })();

  /* ---------------------------------------------- contacto */
  (function () {
    const set = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };
    set("#direccion", ct.direccion);
    set("#ciudad", ct.ciudad);
    set("#pie-direccion", ct.direccion + ", " + ct.ciudad);
    const ig = "https://www.instagram.com/" + ct.instagram;
    const filas = [
      [t("contacto.whatsapp"), `<a href="${esc(waLink(""))}" target="_blank" rel="noopener">${esc(ct.whatsappVisible)}</a>`],
      [t("contacto.mail"), `<a href="mailto:${esc(ct.mail)}">${esc(ct.mail)}</a>`],
      [t("contacto.instagram"), `<a href="${esc(ig)}" target="_blank" rel="noopener">@${esc(ct.instagram)}</a>`],
      ct.horario ? [t("contacto.horario"), esc(ct.horario)] : null
    ].filter(Boolean);
    const dl = $("#contacto-datos");
    if (dl) dl.innerHTML = filas.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${b}</dd>`).join("");
    const llegar = $("#como-llegar"); if (llegar) llegar.href = ct.comoLlegar;
    const mapa = $("#mapa"); if (mapa) mapa.src = ct.mapaEmbed;
    const sala = $('[data-foto-caja="salaDeEspera"]'); if (sala) sala.innerHTML = imgHTML(C.fotos.salaDeEspera, { sizes: "(min-width: 900px) 18vw, 50vw" });
    const pw = $("#pie-wa"); if (pw) { pw.textContent = "WhatsApp " + ct.whatsappVisible; pw.href = waLink(""); }
    const pm = $("#pie-mail"); if (pm) { pm.textContent = ct.mail; pm.href = "mailto:" + ct.mail; }
    const pi = $("#pie-ig"); if (pi) { pi.textContent = "Instagram @" + ct.instagram; pi.href = ig; }
    const pf = $("#pie-fb"); if (pf) { if (ct.facebook) pf.href = ct.facebook; else pf.remove(); }
    const anio = $("#anio"); if (anio) anio.textContent = new Date().getFullYear();
    set("#burbuja-para", llenar(t("turnos.llega"), datosContacto));
  })();

  /* ---------------------------------------------- formulario de turnos */
  const form = $("#form-turno");
  const tt = C.turnos;
  (function () {
    if (!form) return;
    const sel = $("#f-tratamiento");
    sel.innerHTML = `<option value="">${esc(t("turnos.elegir"))}</option>` +
      (tt.otros || []).map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join("") +
      todos.map((x) => `<option value="${esc(x.nombre)}" data-id="${esc(x.id)}">${esc(x.nombre)}</option>`).join("");
    const opciones = (caja, nombre, lista) => {
      const fila = document.createElement("div");
      fila.className = "opciones__fila";
      fila.innerHTML = lista.map((x, i) =>
        `<label class="opcion"><input type="radio" name="${nombre}" value="${esc(x)}"${i === lista.length - 1 ? " checked" : ""}><span>${esc(x)}</span></label>`).join("");
      caja.appendChild(fila);
    };
    opciones($("#f-dia"), "dia", tt.dias);
    opciones($("#f-horario"), "horario", tt.horarios);
  })();

  const valores = () => {
    const f = new FormData(form);
    return {
      nombre: String(f.get("nombre") || "").trim().replace(/\s+/g, " "),
      tratamiento: String(f.get("tratamiento") || ""),
      dia: String(f.get("dia") || ""),
      horario: String(f.get("horario") || "")
    };
  };
  const textoMensaje = (v) => llenar(tt.mensaje, {
    nombre: v.nombre || t("turnos.falta"), tratamiento: v.tratamiento || t("turnos.falta"),
    dia: v.dia || t("turnos.falta"), horario: v.horario || t("turnos.falta")
  });
  const reglas = {
    nombre: (v) => v.trim().length >= 2 || "errores.nombre",
    tratamiento: (v) => !!v || "errores.tratamiento"
  };
  function revisar(el) {
    const regla = reglas[el.name];
    if (!regla) return true;
    const r = regla(el.value);
    const ok = r === true;
    const caja = el.closest(".campo");
    caja.classList.toggle("mal", !ok);
    el.setAttribute("aria-invalid", String(!ok));
    $(".error", caja).textContent = ok ? "" : t("turnos." + r);
    return ok;
  }
  function previa() {
    const p = $("#mensaje-previo");
    if (p && form) p.textContent = textoMensaje(valores());
  }
  if (form) {
    previa();
    form.addEventListener("input", (e) => {
      previa();
      const caja = e.target.closest(".campo");
      if (caja && caja.classList.contains("mal")) revisar(e.target);
    });
    form.addEventListener("change", previa);
    $$("input[name=nombre], select", form).forEach((el) => el.addEventListener("blur", () => { if (el.value) revisar(el); }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const malos = $$("input[name=nombre], select", form).filter((el) => !revisar(el));
      if (malos.length) { malos[0].focus(); return; }
      const v = valores();
      const texto = textoMensaje(v);
      const listo = () => {
        form.hidden = true;
        const caja = $("#listo");
        $("#listo-titulo").textContent = llenar(t("turnos.listoTitulo"), { nombre: v.nombre.split(" ")[0] });
        $("#listo-texto").textContent = t(muestra ? "turnos.listoTexto" : "turnos.listoTextoReal");
        caja.hidden = false;
        caja.focus();
      };
      if (muestra) { vistaPrevia({ texto, alConfirmar: listo }); return; }
      // Web real: se abre WhatsApp con el mensaje listo; el aviso pide tocar Enviar
      // si el navegador bloquea la pestaña nueva (pasa en algunos navegadores de apps), va directo
      const w = window.open(waLink(texto), "_blank");
      if (w) w.opener = null; else location.href = waLink(texto);
      listo();
    });
    const otra = $("#listo-otra");
    if (otra) otra.addEventListener("click", () => {
      form.reset(); form.hidden = false; $("#listo").hidden = true;
      $$(".campo", form).forEach((c) => c.classList.remove("mal"));
      $$(".error", form).forEach((x) => { x.textContent = ""; });
      previa(); $("#f-nombre").focus();
    });
  }
  // "Pedir turno" de cada tratamiento: lo deja elegido en el formulario
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("[data-tratamiento]");
    if (!a || !form) return;
    const op = $(`#f-tratamiento option[data-id="${a.dataset.tratamiento}"]`);
    if (op) { $("#f-tratamiento").value = op.value; revisar($("#f-tratamiento")); previa(); }
    setTimeout(() => $("#f-nombre").focus({ preventScroll: true }), reduce.matches ? 0 : 600);
  });

  /* ---------------------------------------------- modo muestra: cómo llegaría el mensaje */
  function vistaPrevia(o) {
    const viejo = $(".previa"); if (viejo) viejo.remove();
    const quien = document.activeElement;
    const root = document.createElement("div");
    root.className = "previa";
    const para = o.mail
      ? `<p class="previa__para">${esc(t("muestra.para"))}: <b>${esc(o.mail)}</b>${o.asunto ? ` · ${esc(t("muestra.asunto"))}: ${esc(o.asunto)}` : ""}</p>`
      : `<p class="previa__para">${esc(t("muestra.para"))}: <b>WhatsApp ${esc(ct.whatsappVisible)}</b></p>`;
    root.innerHTML = `
      <div class="previa__fondo"></div>
      <div class="previa__caja" role="dialog" aria-modal="true" aria-labelledby="previa-titulo">
        <div class="previa__cabeza">
          <h2 id="previa-titulo">${esc(t("muestra.titulo"))}</h2>
          <button class="previa__x" type="button" aria-label="${esc(t("muestra.cerrar"))}">×</button>
        </div>
        ${para}
        ${o.texto ? `<div class="burbuja"><p class="burbuja__texto" style="min-height:0">${esc(o.texto)}</p></div>` : ""}
        <p class="previa__nota">${esc(o.mail ? t("muestra.notaMail") : t("muestra.nota"))}</p>
        <button class="btn previa__ok" type="button">${esc(t("muestra.entendido"))}</button>
      </div>`;
    document.body.appendChild(root);
    raiz.style.overflow = "hidden";
    const cerrar = (confirmado) => {
      root.remove(); raiz.style.overflow = "";
      document.removeEventListener("keydown", teclas);
      if (confirmado === true && o.alConfirmar) o.alConfirmar(); else if (quien && quien.focus) quien.focus();
    };
    const teclas = (e) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "Tab") {
        const b = $$("button", root), a = b[0], z = b[b.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", teclas);
    $(".previa__fondo", root).addEventListener("click", () => cerrar());
    $(".previa__x", root).addEventListener("click", () => cerrar());
    $(".previa__ok", root).addEventListener("click", () => cerrar(true));
    $(".previa__ok", root).focus();
  }
  if (muestra) {
    const aviso = $("#muestra-aviso"); if (aviso) aviso.hidden = false;
    // WhatsApp y mail: muestran cómo llegaría, no mandan nada
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href^="mailto:"], a[href^="https://wa.me/"]');
      if (!a) return;
      e.preventDefault();
      const href = a.getAttribute("href");
      if (href.startsWith("mailto:")) {
        const [dir, q = ""] = href.slice(7).split("?");
        const ps = new URLSearchParams(q);
        vistaPrevia({ mail: decodeURIComponent(dir), asunto: ps.get("subject") || "", texto: ps.get("body") || "" });
        return;
      }
      let texto = "";
      try { texto = new URL(href).searchParams.get("text") || ""; } catch (err) { /* nada */ }
      vistaPrevia({ texto });
    }, true);
  }

  /* ---------------------------------------------- barra: aparece al salir de la portada */
  const barra = $("#barra"), tarjeta = $(".portada__tarjeta");
  if (barra && tarjeta && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      const pasada = !e.isIntersecting && e.boundingClientRect.top < 0;
      barra.classList.toggle("ver", pasada);
      barra.inert = !pasada;
    }, { threshold: 0 }).observe(tarjeta);
    barra.inert = true;
  }
  // marca en la barra la sección que estás mirando
  (function () {
    const links = $$("[data-seccion]");
    const secciones = links.map((a) => document.getElementById(a.dataset.seccion)).filter(Boolean);
    if (!secciones.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.setAttribute("aria-current", String(a.dataset.seccion === e.target.id))); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secciones.forEach((s) => io.observe(s));
  })();

  /* ---------------------------------------------- datos para Google (aunque la demo no se indexa) */
  (function () {
    const s = $("#datos-estructurados");
    if (!s) return;
    try {
      const d = JSON.parse(s.textContent);
      d.name = C.consultorio.nombre;
      d.email = ct.mail;
      d.address.streetAddress = ct.direccion;
      d.address.addressLocality = ct.ciudad;
      s.textContent = JSON.stringify(d);
    } catch (err) { /* queda el de index.html */ }
  })();

  /* ---------------------------------------------- entradas al bajar (una vez) */
  (function () {
    const els = $$("[data-aparece]");
    if (reduce.matches || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("entro")); return; }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("entro"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    els.forEach((el) => io.observe(el));
  })();
})();
