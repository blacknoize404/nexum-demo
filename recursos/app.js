/* Nexum · Demo navegable — lógica de la app y del recorrido guiado.
   Sin dependencias ni servidor: se abre con doble clic en index.html.
   Datos ficticios o simulados: ver datos.js. */
(function () {
  "use strict";
  var D = window.NX_DATOS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Formato: coma decimal y espacio de miles ---------- */
  function fmt(n, dec) {
    dec = dec || 0;
    var s = Math.abs(n).toFixed(dec).split(".");
    var ent = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (n < 0 ? "−" : "") + ent + (dec ? "," + s[1] : "");
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- Iconos (trazo, 24×24) ---------- */
  var P = {
    inicio: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
    escudo: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z M8.5 12l2.5 2.5 4.5-5",
    caja: "M3 7l9-4 9 4-9 4-9-4z M3 7v10l9 4 9-4V7 M12 11v10",
    campana: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z M10 20a2 2 0 0 0 4 0",
    grafico: "M4 20V4 M4 20h16 M7 15l4-4 3 3 5-6",
    chispa: "M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z",
    contrato: "M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6",
    hoja: "M5 19c0-8 6-14 15-14 0 9-6 15-14 15 M5 19l7-7",
    etiqueta: "M3 12V4h8l10 10-8 8z M7.5 7.5h.01",
    edificio: "M4 21V5l8-3v19 M12 8l8 3v10 M2 21h20 M8 9h.01 M8 13h.01 M8 17h.01 M16 14h.01 M16 18h.01",
    check: "M5 12l5 5 9-10",
    pin: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
    candado: "M6 11h12v10H6z M8 11V8a4 4 0 0 1 8 0v3",
    micro: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M5 11a7 7 0 0 0 14 0 M12 18v3",
    altavoz: "M4 9h4l5-4v14l-5-4H4z M16.5 8.5a5 5 0 0 1 0 7 M19 6a8.5 8.5 0 0 1 0 12",
    enviar: "M4 12l16-8-6 16-2-7z",
    flecha: "M5 12h14 M13 6l6 6-6 6",
    sync: "M20 11a8 8 0 0 0-14.3-4.3L4 8 M4 4v4h4 M4 13a8 8 0 0 0 14.3 4.3L20 16 M20 20v-4h-4",
    reloj: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2",
    subir: "M12 16V4 M6 10l6-6 6 6 M4 20h16",
    mas: "M4 6h16 M4 12h16 M4 18h16",
    derecha: "M9 6l6 6-6 6",
    cerrar: "M6 6l12 12 M18 6L6 18"
  };
  function ico(n, cls) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : "") + '><path d="' + P[n] + '"/></svg>';
  }

  /* ---------- Fotos ilustrativas ---------- */
  var FOTOS = {
    carton: '<svg viewBox="0 0 120 120"><rect width="120" height="120" fill="#EDE6DA"/><rect x="0" y="92" width="120" height="28" fill="#D9CFBF"/>' +
      [0, 1, 2, 3, 4].map(function (i) { var y = 80 - i * 13, x = 14 + (i % 2) * 6; return '<rect x="' + x + '" y="' + y + '" width="86" height="12" rx="1.5" fill="' + (i % 2 ? "#B98A55" : "#C69863") + '"/><path d="M' + (x + 3) + ' ' + (y + 6) + 'h80" stroke="#9C6E3E" stroke-width="1" stroke-dasharray="3 2"/>'; }).join("") +
      '<path d="M57 24v58" stroke="#6B4A28" stroke-width="2"/><path d="M14 52h92" stroke="#6B4A28" stroke-width="2" opacity=".5"/></svg>',
    azucar: '<svg viewBox="0 0 120 120"><rect width="120" height="120" fill="#EEF1F6"/><rect x="0" y="94" width="120" height="26" fill="#DCE1EA"/>' +
      '<rect x="30" y="30" width="38" height="66" rx="6" fill="#F7F3EA" stroke="#B9BFCB" stroke-width="2"/><rect x="33" y="46" width="32" height="47" rx="4" fill="#E9A93C"/><rect x="38" y="22" width="22" height="10" rx="2" fill="#233877"/>' +
      '<rect x="70" y="44" width="30" height="52" rx="5" fill="#F7F3EA" stroke="#B9BFCB" stroke-width="2"/><rect x="73" y="58" width="24" height="35" rx="3" fill="#F2BD5C"/><rect x="77" y="37" width="16" height="9" rx="2" fill="#233877"/>' +
      '<rect x="36" y="60" width="26" height="12" rx="2" fill="#fff" opacity=".85"/></svg>'
  };

  /* ---------- Estado ---------- */
  var INICIAL = function () {
    return { pantalla: "inicio", verificado: false, auditando: false, pasoAud: 0, publicadas: [], plan: "gratis", plantilla: null, bufete: false, firmado: false, chat: [], preguntas: 0, vozAuto: true, anual: false };
  };
  var E = INICIAL();

  var PANTALLAS = [
    // principal: pestaña de la barra inferior en móvil; el resto va en la hoja «Más» (el asistente, en el botón flotante)
    { id: "inicio", titulo: "Inicio", corto: "Inicio", icono: "inicio", grupo: "Mi negocio", principal: true },
    { id: "registro", titulo: "Auditoría de ingreso", corto: "Auditoría", icono: "escudo", desc: "Verificación obligatoria del bufete socio" },
    { id: "fichas", titulo: "Mis fichas", corto: "Fichas", icono: "caja", principal: true },
    { id: "coincidencias", titulo: "Coincidencias", corto: "Alertas", icono: "campana", principal: true },
    { id: "mercado", titulo: "Mercado e IA", corto: "Mercado", icono: "grafico", principal: true },
    { id: "asistente", titulo: "Pregúntale a Nexum", corto: "Preguntar", icono: "micro", flotante: true },
    { id: "contratos", titulo: "Contratos", corto: "Contratos", icono: "contrato", desc: "Plantillas y firma con el bufete" },
    { id: "impacto", titulo: "Impacto", corto: "Impacto", icono: "hoja", desc: "Toneladas, vínculos y eficiencia" },
    { id: "planes", titulo: "Planes", corto: "Planes", icono: "etiqueta", grupo: "Cuenta", desc: "Gratis · Básico · Avanzado · Empresarial" },
    { id: "ceta", titulo: "Vista de CETA", corto: "CETA", icono: "edificio", grupo: "Empresa de interfaz", desc: "Necesidades del mercado → contratos definidos" }
  ];
  var masAbierto = false;
  function planNombre(id) { return D.planes.filter(function (p) { return p.id === id; })[0].nombre; }
  function fichaPorId(id) { return D.fichas.filter(function (f) { return f.id === id; })[0]; }
  function alertasVisibles() { return D.coincidencias.filter(function (c) { return E.publicadas.indexOf(c.ficha) >= 0; }); }
  var conIA = function () { return E.plan === "avanzado" || E.plan === "empresarial"; };

  /* ---------- Asistente: preguntas en lenguaje natural ---------- */
  var RESPUESTAS = {
    harina: {
      pregunta: "¿Qué va a pasar con la harina en mi zona?",
      ia: "general",
      texto: "La harina subirá en las próximas 4 semanas en tu provincia (La Habana); hay poca oferta de aceite en tu municipio (Cerro).",
      voz: "La harina subirá en las próximas cuatro semanas en La Habana. Hay poca oferta de aceite en el Cerro.",
      evidencia: "Canasta común del sector alimentos · precios publicados en la plataforma y precios de referencia · actualización semanal"
    },
    carton: {
      pregunta: "¿A cuánto vendo el cartón?",
      ia: "general",
      texto: "El cartón limpio se paga entre 10 y 13 CUP/kg en La Habana para las próximas 8 semanas. Te sugiero 11 CUP/kg. La imprenta Papel Vivo, a 4 km, compra hasta 1,5 t al mes.",
      voz: "El cartón limpio se paga entre diez y trece pesos el kilo. Te sugiero once. La imprenta Papel Vivo, a cuatro kilómetros, lo compra.",
      evidencia: "14 operaciones registradas y 3 ofertas publicadas en Nexum (simulado) · banda de predicción a 8 semanas"
    },
    margen: {
      pregunta: "¿Me conviene subir el precio del cake de guayaba?",
      ia: "especializada",
      texto: "Con tus costes y la tasa de este mes, tu cake de guayaba deja un margen del 12 %; súbelo 5 % o compra la harina antes del día 20 a estos dos molinos: Molinos Harina Fina y Molino del Sur (ficticios).",
      voz: "Con tus costes y la tasa de este mes, tu cake de guayaba deja un margen del doce por ciento. Súbelo un cinco por ciento, o compra la harina antes del día veinte a estos dos molinos.",
      evidencia: "Tus costes, ventas e inventario (datos propios) + tasa del día + predicción de la harina · actualización diaria"
    },
    azucar: {
      pregunta: "¿Quién compra la azúcar invertida?",
      ia: "general",
      texto: "La destilería artesanal Alambique Azul, a 6 km, busca 50–80 kg al mes. La banda de referencia es de 160 a 210 CUP/kg; te sugiero 180 CUP/kg.",
      voz: "La destilería Alambique Azul, a seis kilómetros, busca entre cincuenta y ochenta kilos al mes. Te sugiero ciento ochenta pesos el kilo.",
      evidencia: "Necesidad publicada por la destilería · banda simulada"
    }
  };
  var ORDEN_PREGUNTAS = ["carton", "margen", "harina", "azucar"];
  function clasificar(t) {
    t = t.toLowerCase();
    if (/harina|aceite|trigo/.test(t)) return "harina";
    if (/cart[oó]n|papel|recorte/.test(t)) return "carton";
    if (/margen|cake|guayaba|subir|conviene|ganancia|costo|coste/.test(t)) return "margen";
    if (/az[uú]car|jarabe|melaza|licor|destiler/.test(t)) return "azucar";
    return null;
  }

  /* ---------- Voz: lectura en voz alta (síntesis del sistema, funciona sin conexión) ---------- */
  var vozES = null;
  function cargarVoces() {
    if (!("speechSynthesis" in window)) return;
    var vs = speechSynthesis.getVoices().filter(function (v) { return /^es/i.test(v.lang); });
    var pref = ["es-MX", "es-US", "es-419", "es-CU", "es-ES"];
    vs.sort(function (a, b) {
      var ia = pref.indexOf(a.lang), ib = pref.indexOf(b.lang);
      return (ia < 0 ? 9 : ia) - (ib < 0 ? 9 : ib) || (b.localService - a.localService);
    });
    vozES = vs[0] || null;
  }
  if ("speechSynthesis" in window) { cargarVoces(); speechSynthesis.onvoiceschanged = cargarVoces; }
  function hablar(texto) {
    if (!("speechSynthesis" in window)) { avisar("Este navegador no lee en voz alta"); return; }
    if (!vozES) cargarVoces();
    if (!vozES) { avisar("No hay una voz en español instalada en este equipo (ver LEEME)"); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(texto);
    u.voice = vozES; u.lang = vozES.lang; u.rate = 1.02;
    speechSynthesis.speak(u);
  }
  function callar() { if ("speechSynthesis" in window) speechSynthesis.cancel(); }

  /* ---------- Aviso flotante ---------- */
  var tAviso;
  function avisar(t) {
    var a = $("#aviso");
    if (!a) { a = document.createElement("div"); a.id = "aviso"; a.className = "aviso"; a.setAttribute("role", "status"); document.body.appendChild(a); }
    a.innerHTML = ico("check") + esc(t);
    a.classList.add("visible");
    clearTimeout(tAviso); tAviso = setTimeout(function () { a.classList.remove("visible"); }, 2600);
  }

  /* ---------- Navegación y marco ---------- */
  function renderNav() {
    var html = '<div class="lateral__logo"><img class="logo-largo" src="recursos/logos/imagotipo-blanco.svg" alt="Nexum"><img class="logo-corto" src="recursos/logos/isotipo-blanco.svg" alt="Nexum"></div>';
    PANTALLAS.forEach(function (p) {
      if (p.grupo) html += '<div class="lateral__grupo">' + p.grupo + "</div>";
      var punto = "";
      if (p.id === "coincidencias" && alertasVisibles().length) punto = '<span class="nav-item__punto">' + alertasVisibles().length + "</span>";
      html += '<button type="button" class="nav-item' + (p.principal ? "" : " nav-sec") + (E.pantalla === p.id ? " activo" : "") + '" data-accion="ir" data-valor="' + p.id + '" id="nav-' + p.id + '" title="' + p.titulo + '">' + ico(p.icono) +
        '<span class="nav-larga">' + p.titulo + '</span><span class="nav-corta">' + p.corto + "</span>" + punto + "</button>";
    });
    // Solo en móvil: pestaña «Más» (activa si la pantalla actual no es principal)
    var actual = PANTALLAS.filter(function (x) { return x.id === E.pantalla; })[0] || PANTALLAS[0];
    html += '<button type="button" class="nav-item nav-mas' + (masAbierto || !actual.principal && !actual.flotante ? " activo" : "") + '" data-accion="mas" aria-haspopup="dialog" aria-expanded="' + masAbierto + '">' + ico("mas") + '<span class="nav-corta">Más</span></button>';
    html += '<div class="lateral__pie">' + ico("sync").replace("<svg", '<svg style="width:14px;height:14px;vertical-align:-2px"') + " Sincronizado · funciona sin conexión</div>";
    $("#lateral").innerHTML = html;
    renderMovil();
  }
  /* Botón flotante del asistente y hoja «Más» (solo se ven en el diseño móvil) */
  function renderMovil() {
    var cont = $("#extrasMovil");
    if (!cont) { cont = document.createElement("div"); cont.id = "extrasMovil"; cont.className = "solo-movil"; $("#app").appendChild(cont); }
    var html = E.pantalla === "asistente" ? "" :
      '<button type="button" class="fab" data-accion="ir" data-valor="asistente" aria-label="Pregúntale a Nexum" title="Pregúntale a Nexum">' + ico("micro") + "</button>";
    if (masAbierto) {
      var filas = "";
      PANTALLAS.filter(function (p) { return !p.principal && !p.flotante; }).forEach(function (p) {
        if (p.grupo) filas += '<p class="hoja__grupo">' + p.grupo + "</p>";
        var estado = p.id === "registro" ? (E.verificado ? '<span class="insignia insignia--ok">Verificada</span>' : '<span class="insignia insignia--pend">Pendiente</span>') : "";
        filas += '<button type="button" class="hoja__item' + (E.pantalla === p.id ? " activo" : "") + '" data-accion="ir" data-valor="' + p.id + '">' +
          '<span class="hoja__icono">' + ico(p.icono) + '</span><span class="hoja__texto"><b>' + p.titulo + "</b><small>" + p.desc + "</small></span>" + estado + ico("derecha", "hoja__flecha") + "</button>";
      });
      html += '<div class="hoja-fondo" data-accion="mas-cerrar"></div>' +
        '<div class="hoja" role="dialog" aria-label="Más secciones"><div class="hoja__asa"></div>' +
        '<div class="hoja__cab"><h3>Más</h3><button type="button" class="hoja__cerrar" data-accion="mas-cerrar" aria-label="Cerrar">' + ico("cerrar") + "</button></div>" +
        filas + "</div>";
    }
    cont.innerHTML = html;
  }
  function ponerMas(abierto) { masAbierto = abierto; renderNav(); }
  function renderSuperior() {
    var p = PANTALLAS.filter(function (x) { return x.id === E.pantalla; })[0];
    var ceta = E.pantalla === "ceta";
    $("#superior").innerHTML =
      '<img class="superior__logo-movil" src="recursos/logos/isotipo-azul.svg" alt="Nexum">' +
      '<h1 class="superior__titulo">' + p.titulo + "</h1>" +
      '<div class="superior__derecha"><span class="chip-demo">Demo · datos ficticios</span>' +
      (ceta
        ? '<div class="usuario"><div class="avatar">C</div><div class="usuario__texto"><div class="usuario__nombre">CETA S.A.</div><div class="usuario__plan">Empresa de interfaz</div></div></div>'
        : '<div class="usuario"><div class="avatar">ML</div><div class="usuario__texto"><div class="usuario__nombre">' + D.negocio.nombre + '</div><div class="usuario__plan">' + (E.verificado ? "✓ Verificada · " : "") + "Plan " + planNombre(E.plan) + "</div></div></div>") +
      "</div>";
  }

  /* ---------- Pantallas ---------- */
  var V = {};

  V.inicio = function () {
    var n = alertasVisibles().length;
    var sig = !E.verificado ? ["Pasa la auditoría de ingreso", "registro"] : E.publicadas.length < 2 ? ["Publica tus residuos como fichas", "fichas"] : !conIA() ? ["Mira tus coincidencias y el precio", "coincidencias"] : !E.firmado ? ["Cierra el trato con una plantilla", "contratos"] : ["Mira tu impacto", "impacto"];
    return '<div class="hero" id="hero"><img class="hero__iso" src="recursos/logos/isotipo-blanco.svg" alt="">' +
      "<div><h2>Hola, Marta</h2><p>" + D.negocio.nombre + " genera cada mes <b>400 kg de recortes de cartón</b> y <b>60 kg de azúcar invertida</b>. Hoy paga por desecharlos. Vamos a convertirlos en ingreso.</p></div>" +
      '<button class="boton boton--acento" data-accion="ir" data-valor="' + sig[1] + '">' + sig[0] + ico("flecha") + "</button></div>" +
      '<div class="rejilla rejilla--4" style="margin-top:24px">' +
      tarjetaEstado("Verificación", E.verificado ? '<span class="insignia insignia--ok">' + ico("escudo") + "Verificada</span>" : '<span class="insignia insignia--pend">Pendiente</span>', "registro") +
      tarjetaEstado("Fichas publicadas", '<span class="cifra cifra--media">' + E.publicadas.length + "<small>de 10</small></span>", "fichas") +
      tarjetaEstado("Coincidencias", '<span class="cifra cifra--media">' + n + "<small>" + (n === 1 ? "nueva" : "nuevas") + "</small></span>", "coincidencias") +
      tarjetaEstado("Plan", '<span class="insignia insignia--info">' + planNombre(E.plan) + "</span>", "planes") +
      "</div>" +
      '<div class="rejilla rejilla--2" style="margin-top:24px">' +
      '<div class="tarjeta"><p class="etiqueta">El negocio</p>' +
      dato("Titular", D.negocio.titular) + dato("Tipo", D.negocio.tipo) + dato("Municipio", D.negocio.municipio) + dato("Trabajadores", D.negocio.trabajadores) +
      '</div><div class="tarjeta"><p class="etiqueta">Pregúntale a Nexum</p><p style="margin-top:0">Pregunta con tu voz, en tus palabras. La respuesta se lee en voz alta.</p>' +
      '<button class="boton boton--secundario" data-accion="ir" data-valor="asistente">' + ico("micro") + "Hacer una pregunta</button>" +
      '<div class="fuente">La app funciona <strong>sin conexión</strong> y sincroniza al volver la señal: pensada para los apagones.</div></div></div>';
  };
  function tarjetaEstado(t, v, ir) {
    return '<button class="tarjeta" style="text-align:left;cursor:pointer" data-accion="ir" data-valor="' + ir + '"><p class="etiqueta">' + t + "</p>" + v + "</button>";
  }
  function dato(a, b) { return '<div class="dato"><span>' + a + "</span><span>" + b + "</span></div>"; }

  V.registro = function () {
    var pasos = D.auditoria.map(function (p, i) {
      var c = E.verificado || i < E.pasoAud ? "hecho" : E.auditando && i === E.pasoAud ? "en-curso" : "";
      return '<li class="' + c + '"><span class="marca-paso">' + (c === "hecho" ? ico("check") : i + 1) + "</span><div><b>" + p.texto + '</b><div class="pequeno tenue">' + p.detalle + "</div></div>" +
        (c === "hecho" ? '<span class="insignia insignia--ok">Conforme</span>' : c === "en-curso" ? '<span class="insignia insignia--info">Revisando…</span>' : '<span class="insignia insignia--neutra">Pendiente</span>') + "</li>";
    }).join("");
    var pie = E.verificado
      ? '<div class="sello" id="selloVerificado">' + ico("escudo") + "<div><strong>Actor verificado</strong>Dictamen del bufete socio · " + D.negocio.alta + ". Visible para todo el mercado.</div></div>"
      : '<button class="boton boton--ancho" data-accion="auditar"' + (E.auditando ? " disabled" : "") + ">" + ico("escudo") + (E.auditando ? "Auditando…" : "Enviar a auditoría") + "</button>" +
        '<p class="pequeno tenue" style="margin:8px 0 0">Auditoría de ingreso: <b>10 USD</b>, incluida en los planes anuales. Obligatoria también en el plan Gratis. En la demo es instantánea.</p>';
    return '<p class="vista__intro">En Nexum solo entran actores auditados. Por eso un negocio verificado es un negocio en el que se puede confiar.</p>' +
      '<div class="rejilla rejilla--lado"><div class="tarjeta" id="tarjetaAuditoria"><div class="tarjeta__cab"><div><p class="etiqueta">Auditoría jurídica de ingreso</p><h3>Revisión de documentos</h3></div>' +
      (E.verificado ? '<span class="insignia insignia--ok">' + ico("check") + "Verificada</span>" : "") + '</div><ol class="pasos-aud">' + pasos + '</ol><hr class="sep">' + pie + "</div>" +
      '<div class="tarjeta"><p class="etiqueta">Datos del registro</p>' +
      dato("Nombre", D.negocio.nombre) + dato("Código", D.negocio.codigo + ' <span class="sim">ficticio</span>') + dato("Forma", "Mipyme privada") + dato("Actividad", "Dulces y confituras") + dato("Municipio", D.negocio.municipio) + dato("Titular", D.negocio.titular) +
      '<div class="fuente">Las firmas y dictámenes los emite el <strong>bufete socio</strong>; Nexum organiza los documentos y el expediente.</div></div></div>';
  };

  V.fichas = function () {
    var lista = D.fichas.map(function (f) {
      var pub = E.publicadas.indexOf(f.id) >= 0;
      return '<div class="tarjeta' + (pub ? "" : " tarjeta--resaltada") + '" id="ficha-' + f.id + '"><div class="ficha">' +
        '<div class="foto">' + FOTOS[f.foto] + '<span class="foto__rotulo">Foto de ejemplo</span></div><div>' +
        '<div class="tarjeta__cab" style="margin-bottom:4px"><h3 class="ficha__nombre">' + f.nombre + "</h3>" + (pub ? '<span class="insignia insignia--ok">' + ico("check") + "Publicada</span>" : '<span class="insignia insignia--pend">Borrador</span>') + "</div>" +
        '<p class="ficha__tecnico"><b>Nombre técnico:</b> ' + f.tecnico + "</p>" +
        '<div class="ficha__cifras"><div><b>' + fmt(f.cantidad) + " " + f.unidad + "</b><span>cantidad</span></div><div><b>" + f.cadencia + "</b><span>cadencia</span></div><div><b>" + f.ubicacion.split(",")[0] + "</b><span>ubicación</span></div></div>" +
        '<p class="pequeno" style="margin:0 0 10px"><b>Condición:</b> ' + f.condicion + "</p>" +
        (pub ? '<button class="boton boton--secundario boton--chico" data-accion="ir" data-valor="coincidencias">' + ico("campana") + "Ver coincidencias</button>"
             : '<button class="boton boton--chico" data-accion="publicar" data-valor="' + f.id + '"' + (E.verificado ? "" : " disabled") + ">" + ico("subir") + "Publicar ficha</button>" + (E.verificado ? "" : ' <span class="pequeno tenue">Primero pasa la auditoría</span>')) +
        "</div></div></div>";
    }).join("");
    return '<p class="vista__intro">Cada residuo o materia prima ociosa es una <b>ficha</b>: lo que otros necesitan saber para comprarlo.</p>' +
      '<div class="tarjeta" style="margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><p class="etiqueta">Plan ' + planNombre(E.plan) + "</p><b>" + E.publicadas.length + " de 10 publicaciones</b> " + '<span class="tenue pequeno">' + (E.plan === "gratis" ? "· sin coste" : "· sin límite en tu plan") + "</span></div>" +
      '<button class="boton boton--secundario boton--chico">' + ico("caja") + "Nueva ficha</button></div>" +
      '<div class="rejilla">' + lista + "</div>";
  };

  V.coincidencias = function () {
    var al = alertasVisibles();
    if (!al.length) return '<div class="vacio">' + ico("campana").replace("<svg", '<svg style="width:32px;height:32px;margin:0 auto 8px;display:block"') + "Aún no hay coincidencias. Publica una ficha y Nexum te avisa cuando alguien necesite lo que te sobra.<br><br>" +
      '<button class="boton boton--chico" data-accion="ir" data-valor="fichas">Ir a mis fichas</button></div>';
    return '<p class="vista__intro">Nexum cruza lo que te sobra con lo que otros actores <b>verificados</b> necesitan cerca de ti.</p><div class="rejilla">' +
      al.map(function (c) {
        var f = fichaPorId(c.ficha);
        return '<div class="tarjeta" id="alerta-' + c.ficha + '"><div class="alerta"><div class="alerta__icono">' + ico("campana") + "</div><div>" +
          '<p class="etiqueta">Coincidencia con tu ficha · ' + f.nombre + "</p>" +
          '<h3 class="alerta__actor">' + c.actor + ' <span class="insignia insignia--ok" style="vertical-align:3px">' + ico("escudo") + "Verificada</span></h3>" +
          '<div class="pequeno tenue">' + c.tipo + " · " + ico("pin").replace("<svg", '<svg style="width:13px;height:13px;vertical-align:-2px"') + " " + c.municipio + " · <b>a " + fmt(c.km) + " km</b></div>" +
          '<p style="margin:8px 0 2px">' + c.necesidad + '</p><p class="pequeno tenue" style="margin:0">' + c.hoy + "</p></div>" +
          '<div class="afinidad"><b>' + c.afinidad + ' %</b><span>afinidad</span><div class="barra-afinidad" style="width:90px"><i style="width:' + c.afinidad + '%"></i></div></div></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="boton boton--chico" data-accion="ir" data-valor="mercado">' + ico("grafico") + "Ver precio sugerido</button>" +
          '<button class="boton boton--secundario boton--chico" data-accion="ir" data-valor="contratos">' + ico("contrato") + "Proponer trato</button></div></div>";
      }).join("") + "</div>";
  };

  V.mercado = function () {
    var pc = D.precioCarton;
    var contenido =
      '<div class="rejilla rejilla--lado">' +
      '<div class="tarjeta" id="tarjetaPrecio"><div class="tarjeta__cab"><div><p class="etiqueta">Predicción de precio · IA general</p><h3>Cartón limpio recuperado · La Habana</h3></div><span class="sim">Dato simulado 🔴</span></div>' +
      '<div class="banda-precio"><span class="cifra cifra--media">' + pc.bandaMin + "–" + pc.bandaMax + '<small>CUP/kg</small></span><span>banda de referencia, próximas 8 semanas · <b>precio sugerido: ' + pc.sugerido + " CUP/kg</b></span></div>" +
      '<div class="grafico" id="graficoPrecio"></div>' +
      '<div class="leyenda-grafico"><span><i style="background:var(--grafico-serie1)"></i>Precio observado</span><span><i style="background:var(--grafico-serie1);opacity:.5"></i>Predicción</span><span><i style="background:var(--color-secundarioClaro);border:1px solid var(--grafico-serie2)"></i>Margen de la predicción</span></div>' +
      '<div class="fuente"><strong>Evidencia:</strong> 14 operaciones registradas y 3 ofertas publicadas en Nexum en 12 semanas; precios de compra de las casas de acopio. <strong>Fuentes:</strong> en la demo, simuladas; en producción, cada punto enlaza a su fuente.</div></div>' +
      '<div class="rejilla"><div class="tarjeta" id="tarjetaCompradores"><p class="etiqueta">Compradores sugeridos · cartón</p>' +
      D.compradores.map(function (c, i) {
        return '<div class="fila-comprador"><div><b>' + c.actor + '</b><span class="pequeno tenue">' + c.detalle + " · " + c.precio + '</span></div><div class="afinidad"><b style="font-size:20px">' + c.afinidad + ' %</b><div class="barra-afinidad" style="width:60px"><i style="width:' + c.afinidad + '%"></i></div></div></div>';
      }).join("") + '<button class="boton boton--ancho" style="margin-top:12px" data-accion="ir" data-valor="contratos">' + ico("contrato") + "Proponer trato a Papel Vivo</button></div>" +
      '<div class="tarjeta"><p class="etiqueta">Azúcar invertida · La Habana</p><span class="cifra cifra--media">' + D.precioAzucar.bandaMin + "–" + D.precioAzucar.bandaMax + '<small>CUP/kg</small></span> <span class="sim">simulado 🔴</span>' +
      '<p class="pequeno" style="margin:6px 0 0">Sugerido: <b>' + D.precioAzucar.sugerido + ' CUP/kg</b> · comprador: Destilería Alambique Azul (6 km)</p></div></div></div>' +
      '<div class="rejilla rejilla--lado" style="margin-top:24px"><div class="tarjeta" id="tarjetaMapa"><div class="tarjeta__cab"><div><p class="etiqueta">Tu cadena · encadenamiento productivo</p><h3>Del residuo al insumo</h3></div><span class="pequeno tenue">Esquema, no a escala</span></div><div class="mapa">' + mapaCadena() + "</div></div>" +
      '<div class="tarjeta"><p class="etiqueta">Referencias con fuente</p><p style="margin-top:0">Así se ve un dato real en Nexum: cifra, fecha y fuente.</p>' +
      '<div class="fuente"><span class="real">Dato real 🟡</span> ' + D.reales.aluminio.texto + " <strong>Fuente:</strong> " + D.reales.aluminio.fuente + "</div>" +
      '<div class="fuente"><span class="real">Tasa</span> Cifras en USD a <b>' + fmt(D.tasa) + ' CUP/USD</b>, la referencia del pitch. Nexum cobra en CUP a la <b>tasa oficial del día</b>.</div></div></div>';
    if (conIA()) return '<p class="vista__intro">Precio con evidencia, compradores y la cadena completa: lo que necesitas para cerrar el trato.</p>' + contenido;
    return '<p class="vista__intro">Precio con evidencia, compradores y la cadena completa: lo que necesitas para cerrar el trato.</p><div class="candado" id="candado"><div class="candado__velo"><div class="candado__caja">' + ico("candado", "icono-grande") +
      "<h3>Predicción de precios</h3><p>La banda de precios, los compradores sugeridos y el mapa de tu cadena están en el plan <b>Avanzado + IA general</b>.</p>" +
      '<button class="boton boton--ancho" data-accion="plan" data-valor="avanzado" id="botonAvanzado">Pasar a Avanzado · 15 USD/mes</button><p class="pequeno tenue" style="margin:8px 0 0">Pago simulado en la demo · incluye 7 días de prueba de la IA especializada</p></div></div>' +
      '<div aria-hidden="true" style="filter:blur(1px);pointer-events:none">' + contenido + "</div></div>";
  };

  function mapaCadena() {
    var nodo = function (x, y, r, color, t1, t2, borde) {
      return '<g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '" stroke="' + (borde || "#fff") + '" stroke-width="3"/>' +
        '<text x="' + x + '" y="' + (y + r + 17) + '" text-anchor="middle" font-size="13" font-weight="600" fill="#1D1D1B">' + t1 + '</text><text x="' + x + '" y="' + (y + r + 32) + '" text-anchor="middle" font-size="11" fill="#6B7080">' + t2 + "</text></g>";
    };
    var punta = function (id, c) { return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + c + '"/></marker>'; };
    return '<svg viewBox="0 0 640 290" role="img" aria-label="Mapa de la cadena: molino, confitería, imprenta y destilería">' +
      "<defs>" + punta("pA", "#233877") + punta("pB", "#2A6496") + punta("pC", "#9A5A00") + punta("pD", "#8A90A2") + "</defs>" +
      '<rect x="0" y="0" width="640" height="290" rx="8" fill="#F4F6FA"/>' +
      '<path d="M60 40 Q 160 20 250 60 T 470 40 T 640 80" fill="none" stroke="#D5D9E3" stroke-width="16" stroke-linecap="round" opacity=".6"/>' +
      '<path d="M0 210 Q 200 180 330 230 T 640 200" fill="none" stroke="#D5D9E3" stroke-width="10" opacity=".6"/>' +
      // aristas
      '<path d="M118 100 L 255 140" stroke="#8A90A2" stroke-width="2" fill="none" marker-end="url(#pD)"/><text x="170" y="108" font-size="11" fill="#4A4F5E">harina</text>' +
      '<path d="M318 128 Q 410 70 500 82" stroke="#233877" stroke-width="2.5" fill="none" marker-end="url(#pA)"/><text x="372" y="78" font-size="11" font-weight="600" fill="#233877">cartón · 400 kg/mes</text>' +
      '<path d="M505 112 Q 420 150 322 152" stroke="#2A6496" stroke-width="2.5" fill="none" marker-end="url(#pB)"/><text x="400" y="160" font-size="11" font-weight="600" fill="#2A6496">cajas de cartón</text>' +
      '<path d="M310 180 Q 400 240 495 222" stroke="#9A5A00" stroke-width="2.5" fill="none" stroke-dasharray="6 5" marker-end="url(#pC)"/><text x="345" y="244" font-size="11" font-weight="600" fill="#9A5A00">azúcar invertida · 60 kg/mes</text>' +
      nodo(95, 92, 22, "#8A90A2", "Molino (ficticio)", "proveedor") +
      nodo(290, 150, 32, "#233877", "Merengue y Canela", "Cerro · tú") +
      nodo(530, 92, 26, "#5DA3DA", "Imprenta Papel Vivo", "4 km · sustituye importación") +
      nodo(530, 222, 22, "#F6A020", "Alambique Azul", "6 km · en negociación") +
      '<text x="290" y="156" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">MyC</text></svg>';
  }

  V.asistente = function () {
    var mensajes = E.chat.map(function (m) {
      if (m.de === "yo") return '<div class="msg msg--yo">' + esc(m.texto) + (m.dictado ? '<span class="msg__nota">' + ico("micro") + "dictado</span>" : "") + "</div>";
      if (m.de === "sistema") return '<div class="msg msg--nx"><p>' + m.texto + "</p></div>";
      var r = RESPUESTAS[m.clave];
      var etq = r.ia === "general" ? '<span class="insignia insignia--info">' + ico("chispa") + "IA general · Avanzado</span>" : '<span class="insignia insignia--pend">' + ico("chispa") + "IA especializada · " + (E.plan === "empresarial" ? "Empresarial" : "prueba de 7 días") + "</span>";
      return '<div class="msg msg--nx" id="resp-' + m.clave + '">' + etq + "<p>" + r.texto + '</p><div class="msg__evidencia">' + r.evidencia + "</div>" +
        '<button class="boton boton--secundario boton--chico" data-accion="escuchar" data-valor="' + m.clave + '">' + ico("altavoz") + "Escuchar</button></div>";
    }).join("");
    var pendientes = ORDEN_PREGUNTAS.filter(function (k) { return !E.chat.some(function (m) { return m.clave === k; }); });
    return '<div class="asistente" id="asistente">' +
      '<div class="asistente__cab"><div><p class="etiqueta">Pregunta con tu voz, en tus palabras</p><p class="pequeno tenue" style="margin:0">IA general en Avanzado (20 preguntas al mes) · IA especializada en Empresarial (200, también sobre tus datos)</p></div>' +
      '<label class="casilla pequeno" style="margin:0"><input type="checkbox" data-accion="voz-auto"' + (E.vozAuto ? " checked" : "") + "> Leer respuestas en voz alta</label></div>" +
      '<div class="mensajes" id="mensajes">' + (mensajes || '<div class="msg msg--nx"><p>Hola, Marta. Pregúntame por precios, compradores o tus márgenes. Puedes hablarme: toca el micrófono.</p></div>') + "</div>" +
      '<div class="sugerencias">' + pendientes.map(function (k) { return '<button class="chip" data-accion="preguntar" data-valor="' + k + '">' + RESPUESTAS[k].pregunta + "</button>"; }).join("") + "</div>" +
      '<form class="entrada" id="formPregunta" autocomplete="off"><button type="button" class="micro" id="botonMicro" data-accion="dictar" aria-label="Dictar pregunta">' + ico("micro") + '</button>' +
      '<input id="campoPregunta" placeholder="Escribe o dicta tu pregunta…" aria-label="Pregunta"><button class="boton boton--chico" type="submit" aria-label="Enviar">' + ico("enviar") + "</button></form>" +
      '<p class="pequeno tenue" style="margin:6px 2px 0">Preguntas este mes: <b>' + E.preguntas + " de " + (E.plan === "empresarial" ? 200 : 20) + "</b> · Demo: el dictado está simulado; la lectura en voz alta usa la voz del equipo y funciona sin conexión.</p></div>";
  };

  V.contratos = function () {
    var c = D.contrato, total = c.meses * c.kgMes * c.precio, usd = total / D.tasa;
    var comUsd = Math.max(usd >= 5000 ? usd * 0.01 : usd * 0.02, 1), comCup = comUsd * D.tasa;
    var lista = D.plantillas.map(function (p) {
      return '<button class="plantilla' + (E.plantilla === p.id ? " activa" : "") + '" data-accion="plantilla" data-valor="' + p.id + '"><div><b>' + p.nombre + '</b><div class="pequeno tenue">' + p.autor + " · usada " + p.usos + ' veces</div></div><span class="pequeno">★ ' + fmt(p.valoracion, 1) + "</span></button>";
    }).join("");
    var papel = !E.plantilla ? '<div class="vacio">Elige una plantilla de la biblioteca: las suben y las rellenan las propias empresas.</div>' :
      '<div class="papel" id="papel"><h4>Contrato de suministro de material reciclable</h4>' +
      '<p>De una parte, <span class="relleno">' + D.negocio.nombre + '</span>, mipyme verificada en Nexum, en lo adelante EL SUMINISTRADOR; y de la otra, <span class="relleno">Imprenta Papel Vivo</span>, mipyme verificada en Nexum, en lo adelante EL CLIENTE.</p>' +
      "<p><b>Objeto.</b> Entrega de <span class=\"relleno\">" + c.kgMes + ' kg</span> mensuales de <span class="relleno">cartón corrugado y papel kraft limpio y seco</span>, en pacas atadas.</p>' +
      '<p><b>Precio y pago.</b> <span class="relleno">' + c.precio + ' CUP/kg</span>, pagaderos por transferencia a los 5 días de cada entrega.</p>' +
      '<p><b>Vigencia.</b> <span class="relleno">' + c.meses + " meses</span> desde la firma; entrega en el domicilio del suministrador (Cerro).</p>" +
      '<div class="firmas"><div class="firma">' + (E.firmado ? '<span class="firma__trazo">M. Ledesma</span>' : "") + "El suministrador</div><div class=\"firma\">" + (E.firmado ? '<span class="firma__trazo">R. Oliva</span>' : "") + "El cliente</div></div></div>" +
      (E.firmado ? "" :
        '<label class="casilla"><input type="checkbox" data-accion="bufete"' + (E.bufete ? " checked" : "") + '><span>Pedir revisión del <b>bufete socio</b> antes de firmar · <b>15 USD</b></span></label>' +
        '<button class="boton boton--ancho" data-accion="firmar">' + ico("contrato") + "Firmar y registrar la operación</button>");
    var registro = !E.firmado ? "" :
      '<div class="tarjeta tarjeta--resaltada" id="registroOperacion" style="margin-top:16px"><div class="tarjeta__cab"><div><p class="etiqueta">Operación registrada</p><h3>Cartón → Imprenta Papel Vivo</h3></div><span class="insignia insignia--ok">' + ico("check") + "Firmado</span></div>" +
      dato("Cantidad", fmt(c.meses * c.kgMes) + " kg en " + c.meses + " entregas") +
      dato("Valor del contrato", fmt(total) + " CUP <span class=\"tenue\">(≈ " + fmt(usd, 2) + " USD)</span>") +
      dato("Comisión de Nexum · 2 %", fmt(comCup) + " CUP <span class=\"tenue\">(≈ " + fmt(comUsd, 2) + " USD)</span>") +
      (E.bufete ? dato("Revisión del bufete", "15 USD") : "") +
      '<p class="pequeno tenue" style="margin:8px 0 0">Regla: 2 % con mínimo de 1 USD por operación; 1 % desde 5 000 USD. Se cobra en CUP a la tasa oficial del día (aquí, ' + fmt(D.tasa) + ' CUP/USD). Precio y volumen simulados.</p>' +
      '<div class="fuente"><span class="real">Dato real 🟢/🟡</span> ' + D.reales.comisiones.texto + " <strong>Fuente:</strong> " + D.reales.comisiones.fuente + "</div></div>";
    return '<p class="vista__intro">Biblioteca colaborativa de plantillas, en todos los planes: cuantas más empresas suben las suyas, más vale para todas.</p>' +
      '<div class="rejilla rejilla--2" style="align-items:start"><div class="tarjeta"><div class="tarjeta__cab"><div><p class="etiqueta">Biblioteca de plantillas</p><h3>Elige una plantilla</h3></div><button class="boton boton--secundario boton--chico">' + ico("subir") + "Subir</button></div>" + lista + "</div>" +
      "<div>" + papel + registro + "</div></div>";
  };

  V.impacto = function () {
    var t = E.firmado ? (D.contrato.meses * D.contrato.kgMes) / 1000 : 0;
    var pil = function (n, eti, cifra, uni, texto, subs) {
      return '<div class="tarjeta pilar pilar--' + n + '"><p class="etiqueta">' + eti + '</p><div class="cifra">' + cifra + "<small>" + uni + '</small></div><p class="pequeno tenue" style="margin:0 0 10px">' + texto + "</p>" +
        subs.map(function (s) { return '<div class="pilar__sub"><span>' + s[0] + "</span><b>" + s[1] + "</b></div>"; }).join("") + "</div>";
    };
    return '<p class="vista__intro">Solo cuentan las operaciones registradas con su contrato. Cifras del caso: <span class="sim">simuladas 🔴</span></p>' +
      '<div class="rejilla rejilla--3" id="pilares">' +
      pil(1, "Economía circular", fmt(t, 1), "t/año", "residuos reutilizados en vez de ir al vertedero", [["Azúcar invertida (en negociación)", "+0,72 t/año"], ["Fichas publicadas", E.publicadas.length]]) +
      pil(2, "Impacto social", E.firmado ? "3" : E.publicadas.length ? "1" : "0", "actores", "verificados y encadenados en tu cadena", [["Nuevos vínculos comerciales", E.firmado ? 1 : 0], ["Contratos con plantilla", E.firmado ? 1 : 0]]) +
      pil(3, "Eficiencia sostenible", fmt(t, 1), "t/año", "de cartón importado que la imprenta sustituye por material local", [["Km de transporte evitados", E.firmado ? "≈ 290 km/año" : "—"], ["CO₂e evitado", "factor por definir"]]) +
      "</div>" +
      '<p class="frase">«No son tres discursos separados: son el mismo circuito de datos bien cerrado.»</p>' +
      '<div class="tarjeta" style="margin-top:24px"><p class="etiqueta">El problema que atacamos</p><p style="margin:0"><span class="real">Dato real 🟡</span> ' + D.reales.rsu.texto + '</p><div class="fuente"><strong>Fuente:</strong> ' + D.reales.rsu.fuente + "</div></div>";
  };

  V.planes = function () {
    var cards = D.planes.map(function (p) {
      var precio = p.mes === 0 ? "0" : E.anual || p.soloAnual ? fmt(p.anio) : fmt(p.mes);
      var per = p.mes === 0 ? "USD" : E.anual || p.soloAnual ? "USD/año" : "USD/mes";
      var nota = p.soloAnual ? "equivale a 60 USD/mes · solo anual" : p.mes && E.anual ? "2 meses gratis" : p.mes ? "o " + fmt(p.anio) + " USD/año" : "para siempre";
      var actual = E.plan === p.id;
      return '<div class="tarjeta plan' + (p.destacado ? " plan--destacado" : "") + (actual ? " plan--actual" : "") + '">' + (p.destacado ? '<span class="plan__cinta">Recomendado</span>' : "") +
        '<p class="etiqueta">' + p.lema + '</p><h3 style="margin:0">' + p.nombre + '</h3><div class="plan__precio"><span class="cifra cifra--media">' + precio + "<small>" + per + '</small></span><div class="pequeno tenue">' + nota + "</div></div>" +
        '<ul class="lista">' + p.incluye.map(function (x) { return "<li>" + ico("check") + "<span>" + x + "</span></li>"; }).join("") + "</ul>" +
        (actual ? '<button class="boton boton--secundario boton--ancho" disabled>Tu plan</button>' : '<button class="boton boton--ancho' + (p.destacado ? "" : " boton--secundario") + '" data-accion="plan" data-valor="' + p.id + '">Elegir</button>') + "</div>";
    }).join("");
    return '<div id="planes"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:24px"><p class="vista__intro" style="margin:0">Todos los planes exigen la auditoría de ingreso e incluyen la biblioteca de plantillas.</p>' +
      '<div class="conmutador conmutador--claro" role="group" aria-label="Periodo"><button data-accion="anual" data-valor="0" class="' + (E.anual ? "" : "activo") + '">Mensual</button><button data-accion="anual" data-valor="1" class="' + (E.anual ? "activo" : "") + '">Anual</button></div></div>' +
      '<div class="rejilla rejilla--4">' + cards + "</div>" +
      '<div class="tarjeta" style="margin-top:24px"><p class="etiqueta">Servicios aparte</p><div class="rejilla rejilla--4" style="gap:12px">' +
      [["10 USD", "Auditoría de ingreso", "incluida en los planes anuales"], ["15 USD", "Revisión de contrato", "la firma el bufete socio"], ["2 %", "Comisión de residuos", "mínimo 1 USD; 1 % desde 5 000 USD"], ["CUP", "Cobro", "a la tasa oficial del día"]].map(function (s) {
        return '<div><span class="cifra cifra--media">' + s[0] + "</span><div><b>" + s[1] + '</b></div><div class="pequeno tenue">' + s[2] + "</div></div>";
      }).join("") + "</div></div>" +
      comparativaIA() + "</div>";
  };

  function comparativaIA() {
    var col = function (tipo, plan, preg, datos, frec, ej, voz, clave) {
      return '<div class="tarjeta' + (clave === "especializada" ? " tarjeta--resaltada" : "") + '"><p class="etiqueta">' + tipo + " · " + plan + '</p><h3>«' + preg + "»</h3>" +
        dato("Con qué datos", datos) + dato("Frecuencia", frec) +
        '<div class="ejemplo-ia" id="ejemplo-' + clave + '">' + ej + "</div>" +
        '<button class="boton boton--secundario boton--chico" data-accion="leer-texto" data-valor="' + esc(voz) + '">' + ico("altavoz") + "Escuchar el ejemplo</button></div>";
    };
    return '<div style="margin-top:32px" id="comparativaIA"><p class="etiqueta">IA general frente a IA especializada</p><p class="vista__intro" style="margin-bottom:16px">La IA general predice una vez el mercado de un sector y sirve a todos; la especializada usa los datos de cada negocio. Por eso cuestan distinto.</p>' +
      '<div class="rejilla rejilla--2">' +
      col("IA general", "Avanzado", "¿Qué está pasando en mi mercado?", "Públicos + agregados y anónimos", "Semanal",
        "«La harina subirá en las próximas 4 semanas en tu provincia; hay poca oferta de aceite en tu municipio.»",
        "La harina subirá en las próximas cuatro semanas en tu provincia. Hay poca oferta de aceite en tu municipio.", "general") +
      col("IA especializada", "Empresarial", "¿Qué me conviene hacer a mí?", "Lo anterior + datos privados del negocio", "Diaria, con analista",
        "«Con tus costes y la tasa de este mes, tu pan de molde deja un margen del 12 %; súbelo 5 % o compra la harina antes del día 20 a estos dos molinos.»",
        "Con tus costes y la tasa de este mes, tu pan de molde deja un margen del doce por ciento. Súbelo un cinco por ciento, o compra la harina antes del día veinte a estos dos molinos.", "especializada") +
      "</div></div>";
  }

  V.ceta = function () {
    return '<div id="ceta"><p class="vista__intro">CETA ve las necesidades <b>agregadas y anónimas</b> del mercado y las convierte en <b>contratos definidos</b> de servicios expertos. Cifras del piloto: <span class="sim">simuladas 🔴</span></p>' +
      '<div class="rejilla rejilla--3">' + D.ceta.kpis.map(function (k) { return '<div class="tarjeta"><span class="cifra">' + k.cifra + '</span><p class="pequeno tenue" style="margin:4px 0 0">' + k.texto + "</p></div>"; }).join("") + "</div>" +
      '<div class="tarjeta" style="margin-top:24px" id="tablaCeta"><div class="tarjeta__cab"><div><p class="etiqueta">De la necesidad al contrato</p><h3>Contratos definidos que nacen de Nexum</h3></div></div>' +
      '<div style="overflow-x:auto"><table class="tabla"><thead><tr><th>Necesidad detectada</th><th>Contrato definido para CETA</th><th>Tipo</th><th>Estado</th></tr></thead><tbody>' +
      D.ceta.necesidades.map(function (n) {
        var cls = n.estado === "Propuesto" ? "insignia--info" : n.estado === "En negociación" ? "insignia--pend" : "insignia--neutra";
        return "<tr><td><b>" + n.necesidad + '</b><span class="pequeno tenue">' + n.senal + "</span></td><td>" + n.contrato + "</td><td>" + n.tipo + '</td><td><span class="insignia ' + cls + '">' + n.estado + "</span></td></tr>";
      }).join("") + "</tbody></table></div>" +
      '<div class="flujo-ceta"><span>Negocios publican</span><i>→</i><span>Nexum agrega</span><i>→</i><span>CETA define el contrato</span><i>→</i><span>Expertos lo ejecutan</span></div></div>' +
      '<div class="tarjeta" style="margin-top:24px"><p class="etiqueta">Mercado del piloto</p><p style="margin:0"><span class="real">Dato real 🟡</span> ' + D.reales.mipymes.texto + '</p><div class="fuente"><strong>Fuente:</strong> ' + D.reales.mipymes.fuente + "</div></div></div>";
  };

  /* ---------- Gráfico de precio (SVG con cruz y tooltip) ---------- */
  function graficoPrecio() {
    var cont = $("#graficoPrecio"); if (!cont) return;
    var pc = D.precioCarton, H = pc.historico, F = pc.prediccion, n = H.length + F.length;
    var W = 640, Ht = 230, ml = 34, mr = 16, mt = 14, mb = 28, y0 = 7, y1 = 14;
    var x = function (i) { return ml + (i / (n - 1)) * (W - ml - mr); };
    var y = function (v) { return mt + (1 - (v - y0) / (y1 - y0)) * (Ht - mt - mb); };
    var m = function (i) { return 0.35 + 0.14 * i; };
    var s = '<svg viewBox="0 0 ' + W + " " + Ht + '" role="img" aria-label="Precio del cartón: observado 12 semanas y predicción 8 semanas, simulado">';
    for (var v = 8; v <= 14; v += 2) s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="var(--grafico-rejilla)" stroke-width="1"/><text x="' + (ml - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v + "</text>";
    var i0 = H.length - 1, sup = "", inf = "";
    sup += "M" + x(i0) + " " + y(H[i0]);
    F.forEach(function (c, k) { sup += " L" + x(i0 + 1 + k) + " " + y(c + m(k)); });
    for (var k = F.length - 1; k >= 0; k--) inf += " L" + x(i0 + 1 + k) + " " + y(F[k] - m(k));
    s += '<path d="' + sup + inf + ' Z" fill="var(--color-secundarioClaro)" stroke="var(--grafico-serie2)" stroke-width="1"/>';
    s += '<line x1="' + x(i0) + '" x2="' + x(i0) + '" y1="' + mt + '" y2="' + (Ht - mb) + '" stroke="var(--grafico-ejes)" stroke-dasharray="3 3"/>';
    s += '<text x="' + (x(i0) + 4) + '" y="' + (mt + 10) + '" class="rotulo-directo">hoy</text>';
    s += '<polyline points="' + H.map(function (v, i) { return x(i) + "," + y(v); }).join(" ") + '" fill="none" stroke="var(--grafico-serie1)" stroke-width="2" stroke-linejoin="round"/>';
    s += '<polyline points="' + [x(i0) + "," + y(H[i0])].concat(F.map(function (v, k) { return x(i0 + 1 + k) + "," + y(v); })).join(" ") + '" fill="none" stroke="var(--grafico-serie1)" stroke-width="2" stroke-dasharray="5 4" opacity=".75"/>';
    s += '<text x="' + x(n - 1) + '" y="' + (y(F[F.length - 1]) - 14) + '" text-anchor="end" class="rotulo-directo">' + fmt(F[F.length - 1], 1) + "</text>";
    s += '<text x="' + ml + '" y="' + (Ht - 8) + '">−12 sem</text><text x="' + x(i0) + '" y="' + (Ht - 8) + '" text-anchor="middle">hoy</text><text x="' + (W - mr) + '" y="' + (Ht - 8) + '" text-anchor="end">+8 sem</text>';
    s += '<g id="cruz" style="display:none"><line id="cruzL" y1="' + mt + '" y2="' + (Ht - mb) + '" stroke="var(--color-tinta)" stroke-width="1"/><circle id="cruzP" r="5" fill="var(--grafico-serie1)" stroke="#fff" stroke-width="2"/></g>';
    s += '<rect x="' + ml + '" y="0" width="' + (W - ml - mr) + '" height="' + Ht + '" fill="transparent" id="zonaGrafico"/></svg><div class="tooltip" id="tooltipPrecio"></div>';
    cont.innerHTML = s;
    var svg = $("svg", cont), zona = $("#zonaGrafico", cont), tip = $("#tooltipPrecio", cont);
    function mover(ev) {
      var r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) * (W / r.width);
      var i = Math.max(0, Math.min(n - 1, Math.round(((px - ml) / (W - ml - mr)) * (n - 1))));
      var val, txt;
      if (i <= i0) { val = H[i]; txt = (i === i0 ? "Hoy" : "Semana " + (i - i0)) + ": <b>" + fmt(val, 1) + " CUP/kg</b>"; }
      else { var k = i - i0 - 1; val = F[k]; txt = "Semana +" + (k + 1) + ": <b>" + fmt(val, 1) + "</b> (" + fmt(val - m(k), 1) + "–" + fmt(val + m(k), 1) + ") CUP/kg"; }
      $("#cruz", cont).style.display = "";
      $("#cruzL", cont).setAttribute("x1", x(i)); $("#cruzL", cont).setAttribute("x2", x(i));
      $("#cruzP", cont).setAttribute("cx", x(i)); $("#cruzP", cont).setAttribute("cy", y(val));
      tip.innerHTML = txt; tip.style.opacity = 1;
      tip.style.left = (x(i) * r.width / W) + "px"; tip.style.top = (y(val) * r.height / Ht) + "px";
    }
    zona.addEventListener("mousemove", mover);
    zona.addEventListener("mouseleave", function () { $("#cruz", cont).style.display = "none"; tip.style.opacity = 0; });
  }

  /* ---------- Render ---------- */
  function render(mantenerScroll) {
    var vista = $("#vista"), top = vista.scrollTop;
    renderNav(); renderSuperior();
    vista.innerHTML = V[E.pantalla]();
    graficoPrecio();
    var men = $("#mensajes"); if (men) men.scrollTop = men.scrollHeight;
    if (mantenerScroll) vista.scrollTop = top;
    if (tour.activo) setTimeout(colocarFoco, 30);
  }
  function ir(p, sinHash) {
    if (!V[p]) p = "inicio";
    masAbierto = false;
    var cambio = E.pantalla !== p;
    E.pantalla = p;
    if (!sinHash && location.hash !== "#" + p) history.replaceState(null, "", "#" + p);
    render(!cambio);
    if (cambio) $("#vista").scrollTop = 0;
  }

  /* ---------- Acciones del caso ---------- */
  var tAud;
  function auditar(rapido) {
    if (E.verificado) return;
    clearInterval(tAud);
    if (rapido) { E.auditando = false; E.verificado = true; E.pasoAud = D.auditoria.length; render(true); return; }
    E.auditando = true; E.pasoAud = 0; render(true);
    tAud = setInterval(function () {
      E.pasoAud++;
      if (E.pasoAud >= D.auditoria.length) { clearInterval(tAud); E.auditando = false; E.verificado = true; avisar("Auditoría superada: ya eres actor verificado"); }
      if (E.pantalla === "registro") render(true);
      if (tour.activo) colocarFoco();
    }, 520);
  }
  function publicar(id) {
    if (!E.verificado) auditar(true);
    if (E.publicadas.indexOf(id) < 0) { E.publicadas.push(id); avisar("Ficha publicada · Nexum busca coincidencias"); }
    render(true);
  }
  function ponerPlan(id) {
    E.plan = id; avisar("Plan " + planNombre(id) + " activado (pago simulado)"); render(true);
  }
  function preguntar(clave, texto, dictado) {
    if (!clave) clave = clasificar(texto || "");
    E.chat.push({ de: "yo", texto: texto || RESPUESTAS[clave].pregunta, dictado: !!dictado });
    if (!conIA()) {
      E.chat.push({ de: "sistema", texto: 'El asistente está en los planes Avanzado y Empresarial. <button class="enlace" data-accion="plan" data-valor="avanzado">Pasar a Avanzado</button>' });
    } else if (!clave) {
      E.chat.push({ de: "sistema", texto: "En esta demo respondo sobre la harina, el precio del cartón, la azúcar invertida y el margen de tus productos. Prueba con una de las sugerencias." });
    } else {
      E.preguntas++;
      E.chat.push({ de: "nx", clave: clave });
      if (E.vozAuto && !modoCaptura) hablar(RESPUESTAS[clave].voz);
    }
    render(true);
  }
  function dictar() {
    var pend = ORDEN_PREGUNTAS.filter(function (k) { return !E.chat.some(function (m) { return m.clave === k; }); });
    var clave = pend[0] || "carton", texto = RESPUESTAS[clave].pregunta;
    var b = $("#botonMicro"), campo = $("#campoPregunta");
    if (!b || b.classList.contains("escuchando")) return;
    callar();
    b.classList.add("escuchando"); campo.value = ""; campo.placeholder = "Escuchando…";
    var i = 0;
    setTimeout(function () {
      var t = setInterval(function () {
        i++; campo.value = texto.slice(0, i);
        if (i >= texto.length) { clearInterval(t); setTimeout(function () { preguntar(clave, texto, true); }, 300); }
      }, 28);
    }, 900);
  }
  function firmar() {
    if (!E.plantilla) E.plantilla = "suministro";
    E.firmado = true; avisar("Contrato firmado y operación registrada"); render(true);
  }
  function estadoCompleto() {
    E.verificado = true; E.pasoAud = D.auditoria.length; E.publicadas = ["carton", "azucar"]; E.plan = "avanzado"; E.plantilla = "suministro"; E.firmado = true;
    E.chat = [{ de: "yo", texto: RESPUESTAS.carton.pregunta, dictado: true }, { de: "nx", clave: "carton" }, { de: "yo", texto: RESPUESTAS.margen.pregunta, dictado: true }, { de: "nx", clave: "margen" }];
    E.preguntas = 2;
  }

  /* ---------- Recorrido guiado ---------- */
  var PASOS = [
    { p: "inicio", o: "#hero", t: "El caso: una confitería de La Habana", x: "Merengue y Canela (ficticia) genera cada mes 400 kg de recortes de cartón y 60 kg de azúcar invertida. Hoy paga por desecharlos." },
    { p: "registro", o: "#tarjetaAuditoria", t: "1 · Auditoría jurídica de ingreso", x: "Para entrar, todo actor pasa la auditoría: el bufete socio revisa sus documentos.", a: function () { auditar(); } },
    { p: "registro", o: "#selloVerificado", t: "Verificada ante todo el mercado", x: "En Nexum solo hay actores auditados: esa es la confianza que vendemos.", a: function () { auditar(true); } },
    { p: "fichas", o: "#ficha-carton", t: "2 · El residuo es una ficha", x: "Nombre técnico, cantidad, cadencia, ubicación, fotos y condición. Lo publica gratis.", a: function () { publicar("carton"); } },
    { p: "fichas", o: "#ficha-azucar", t: "También la azúcar invertida", x: "60 kg al mes, en garrafas selladas.", a: function () { publicar("azucar"); } },
    { p: "coincidencias", o: "#alerta-carton", t: "3 · Alerta de coincidencia", x: "Una imprenta a 4 km compra cartón limpio. Hoy lo importa." },
    { p: "coincidencias", o: "#alerta-azucar", t: "Y otra", x: "Una destilería artesanal busca azúcar invertida." },
    { p: "mercado", o: ".candado__caja", t: "4 · ¿A qué precio vender?", x: "Para saberlo pasa a un plan de pago: Avanzado, 15 USD al mes.", a: function () { if (conIA()) E.plan = "gratis"; } },
    { p: "mercado", o: "#tarjetaPrecio", t: "Banda de precio con evidencia", x: "Entre 10 y 13 CUP/kg en las próximas 8 semanas; sugiere 11. La fuente y la evidencia están a la vista. (Dato simulado.)", a: function () { if (!conIA()) ponerPlan("avanzado"); } },
    { p: "mercado", o: "#tarjetaCompradores", t: "El mejor comprador", x: "El motor ordena a los compradores verificados por afinidad, distancia y precio." },
    { p: "mercado", o: "#tarjetaMapa", t: "La cadena se cierra", x: "La imprenta convierte el cartón en cajas y se las vende a la confitería. El residuo vuelve como insumo." },
    { p: "asistente", o: "#asistente", t: "Pregúntale a Nexum, con la voz", x: "En el móvil pregunta en sus palabras y la respuesta se lee en voz alta. Responde la IA general.", a: function () { if (!E.chat.some(function (m) { return m.clave === "carton"; })) setTimeout(function () { dictar(); }, 150); } },
    { p: "asistente", o: "#asistente", t: "IA general frente a especializada", x: "La general dice qué pasa en el mercado; la especializada, con sus datos, qué le conviene a ella.", a: function () { if (!E.chat.some(function (m) { return m.clave === "margen"; })) setTimeout(function () { dictar(); }, 150); } },
    { p: "contratos", o: "#papel", t: "5 · Contrato con plantilla", x: "Usa una plantilla que subió otra empresa: los datos se rellenan solos.", a: function () { callar(); E.plantilla = "suministro"; } },
    { p: "contratos", o: "#registroOperacion", t: "Operación registrada", x: "52 800 CUP en 12 entregas. Nexum cobra el 2 %, con mínimo de 1 USD: 1 056 CUP.", a: function () { firmar(); } },
    { p: "impacto", o: "#pilares", t: "6 · Impacto en tres pilares", x: "Toneladas reutilizadas, actores encadenados e importaciones sustituidas: el mismo circuito de datos bien cerrado." },
    { p: "planes", o: "#planes", t: "7 · Planes", x: "Gratis para entrar; 5, 15 y 60 USD al mes según cuánta inteligencia necesite cada negocio." },
    { p: "ceta", o: "#tablaCeta", t: "Y para CETA", x: "Las necesidades agregadas del mercado se convierten en contratos definidos de servicios expertos." }
  ];
  var tour = { activo: false, i: 0 };
  function tourIr(i) {
    if (i < 0) i = 0;
    if (i >= PASOS.length) { tourSalir(); avisar("Fin del recorrido"); return; }
    tour.i = i;
    var paso = PASOS[i];
    if (paso.a) paso.a();
    ir(paso.p);
    $("#leyendaPaso").textContent = "Paso " + (i + 1) + " de " + PASOS.length;
    $("#leyendaTitulo").textContent = paso.t;
    $("#leyendaTexto").textContent = paso.x;
    $("#leyendaSiguiente").textContent = i === PASOS.length - 1 ? "Terminar" : "Siguiente";
    setTimeout(function () {
      var o = $(paso.o);
      if (o) o.scrollIntoView({ block: "center", behavior: "auto" });
      colocarFoco();
    }, 40);
  }
  function colocarFoco() {
    if (!tour.activo) return;
    var o = $(PASOS[tour.i].o), f = $("#foco");
    if (!o) { f.hidden = true; return; }
    var r = o.getBoundingClientRect(), vr = $("#vista").getBoundingClientRect(), pad = 6;
    var top = Math.max(r.top, vr.top) - pad, bottom = Math.min(r.bottom, vr.bottom) + pad;
    f.hidden = false;
    f.style.left = (r.left - pad) + "px"; f.style.top = top + "px";
    f.style.width = (r.width + pad * 2) + "px"; f.style.height = Math.max(0, bottom - top) + "px";
  }
  function tourEmpezar() {
    E = INICIAL(); callar(); clearInterval(tAud);
    tour.activo = true; $("#leyenda").hidden = false; tourIr(0);
  }
  function tourSalir() { tour.activo = false; $("#leyenda").hidden = true; $("#foco").hidden = true; }

  /* ---------- Modo escritorio / móvil ---------- */
  /* En pantallas grandes y proyectores, la app de escritorio se amplía como si se viera a 1440 px de ancho */
  var ANCHO_BASE = 1440, ZOOM_MAX = 1.6;
  function escalar() {
    var zv = Math.min(ZOOM_MAX, Math.max(1, window.innerWidth / ANCHO_BASE)); // barra y leyenda: siempre
    var z = document.body.classList.contains("modo-movil") ? 1 : zv;          // app: solo en escritorio
    $("#app").style.zoom = z === 1 ? "" : z.toFixed(3);
    document.documentElement.style.setProperty("--zoom-demo", zv.toFixed(3));
    colocarFoco();
  }
  function ponerModo(m) {
    document.body.classList.toggle("modo-movil", m === "movil");
    escalar();
    $$(".barra-demo .conmutador button").forEach(function (b) { b.classList.toggle("activo", b.dataset.valor === m); });
    setTimeout(colocarFoco, 60);
  }

  /* ---------- Eventos ---------- */
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-accion]"); if (!b) return;
    var a = b.dataset.accion, v = b.dataset.valor;
    if (b.tagName === "INPUT") return; // casillas: se manejan en change
    switch (a) {
      case "ir": ir(v); break;
      case "mas": ponerMas(!masAbierto); break;
      case "mas-cerrar": ponerMas(false); break;
      case "modo": ponerModo(v); break;
      case "reiniciar": tourSalir(); callar(); clearInterval(tAud); E = INICIAL(); ir("inicio"); avisar("Demo reiniciada"); break;
      case "recorrido": tourEmpezar(); break;
      case "tour-siguiente": tourIr(tour.i + 1); break;
      case "tour-atras": tourIr(tour.i - 1); break;
      case "tour-salir": tourSalir(); break;
      case "auditar": auditar(); break;
      case "publicar": publicar(v); break;
      case "plan": ponerPlan(v); break;
      case "anual": E.anual = v === "1"; render(true); break;
      case "plantilla": E.plantilla = v === "suministro" ? v : "suministro"; if (v !== "suministro") avisar("En la demo se usa la plantilla de suministro"); render(true); break;
      case "firmar": firmar(); break;
      case "preguntar": preguntar(v); break;
      case "dictar": dictar(); break;
      case "escuchar": hablar(RESPUESTAS[v].voz); break;
      case "leer-texto": hablar(v); break;
    }
  });
  document.addEventListener("change", function (ev) {
    var a = ev.target.dataset && ev.target.dataset.accion;
    if (a === "bufete") E.bufete = ev.target.checked;
    if (a === "voz-auto") { E.vozAuto = ev.target.checked; if (!E.vozAuto) callar(); }
  });
  document.addEventListener("submit", function (ev) {
    if (ev.target.id !== "formPregunta") return;
    ev.preventDefault();
    var t = $("#campoPregunta").value.trim(); if (!t) return;
    preguntar(null, t);
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && masAbierto) { ponerMas(false); return; }
    if (!tour.activo) return;
    if (ev.target.tagName === "INPUT") return;
    if (ev.key === "ArrowRight" || ev.key === " " || ev.key === "PageDown") { ev.preventDefault(); tourIr(tour.i + 1); }
    else if (ev.key === "ArrowLeft" || ev.key === "PageUp") { ev.preventDefault(); tourIr(tour.i - 1); }
    else if (ev.key === "Escape") tourSalir();
  });
  window.addEventListener("resize", escalar);
  $("#vista").addEventListener("scroll", colocarFoco, { passive: true });
  window.addEventListener("hashchange", function () { ir(location.hash.slice(1), true); });

  /* ---------- Arranque (parámetros: ?captura=1&estado=completo&foco=#id) ---------- */
  var q = new URLSearchParams(location.search), modoCaptura = q.get("captura") === "1";
  if (q.get("estado") === "completo") estadoCompleto();
  if (modoCaptura) document.body.classList.add("modo-captura");
  if (q.get("modo") === "movil") ponerModo("movil"); else escalar();
  ir(location.hash.slice(1) || "inicio", true);
  if (q.get("foco")) { var fo = $(q.get("foco")); if (fo) fo.scrollIntoView({ block: "start" }); }
})();
