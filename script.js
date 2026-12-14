/* =====================================================================
   «¿Y si tu futuro está en la información?»
   Todo lo editable está en la PARTE 1. La PARTE 2 es la lógica.
   Sin dependencias, sin registro y sin envío de datos.
   ===================================================================== */

/* ===================== PARTE 1 · CONTENIDO EDITABLE ===================== */

const CONFIG = {
  nombre: "¿Y si tu futuro está en la información?",
  bajada: "Descubre si la Bibliotecología podría ser tu camino",
  organizacion: "Colegio de Bibliotecarios de Chile",
  logo: "images/logo-cbc.svg",          // Reemplazar por el logotipo oficial (SVG o PNG)
  urlPublica: "",                       // Ej.: "https://usuario.github.io/orientacion/". Vacío = dirección actual
  fraseTarjeta: "Hay muchas formas de cambiar el mundo con información.",
  maxPorPregunta: 1,                    // Alternativas por pregunta (con 1 avanza sola al tocar)
  // Aviso de admisión: se oculta solo después de la fecha "hasta". Para quitarlo: avisoAdmision: null
  avisoAdmision: {
    hasta: "2027-01-07T23:59:59-03:00",
    texto: "Admisión 2027: resultados PAES el 4 de enero y postulaciones del 4 al 7 de enero de 2027."
  }
};

/* Las seis dimensiones. La clave (C, O, S, T, L, G) se usa en las preguntas. */
const DIMENSIONES = {
  C: {
    nombre: "Curiosidad e investigación", corto: "Investigación", color: "#3446F0",
    descripcion: "Te mueve buscar respuestas, seguir pistas y comprobar si algo es cierto.",
    lectura: "Podrías disfrutar tareas donde una buena pregunta es el punto de partida: rastrear fuentes, comparar versiones y llegar a una respuesta confiable.",
    actividades: ["Ayudar a un equipo médico o jurídico a encontrar la evidencia que necesita", "Verificar información y enseñar a detectar noticias falsas", "Apoyar proyectos de investigación con búsquedas especializadas"],
    areas: [3, 4, 5]
  },
  O: {
    nombre: "Organización y pensamiento sistemático", corto: "Organización", color: "#7A45E5",
    descripcion: "Te gusta ordenar, clasificar y ver cómo se conectan las cosas.",
    lectura: "Tienes afinidad con el diseño de sistemas que permiten encontrar lo que se busca: categorías, etiquetas, estructuras y criterios claros.",
    actividades: ["Diseñar cómo se organiza un archivo de una institución", "Describir recursos con metadatos para que se puedan encontrar", "Ordenar los documentos de una organización durante todo su ciclo de vida"],
    areas: [3, 6, 7]
  },
  S: {
    nombre: "Comunicación y servicio", corto: "Servicio", color: "#D93A4A",
    descripcion: "Disfrutas explicar, orientar y ayudar a que otras personas aprendan.",
    lectura: "Esta profesión trabaja mucho con personas. Podría interesarte acompañar a quien no sabe por dónde empezar y lograr que aprenda a buscar por su cuenta.",
    actividades: ["Orientar a estudiantes en sus trabajos de investigación", "Dar talleres de alfabetización digital a personas mayores", "Diseñar servicios a la medida de una comunidad"],
    areas: [0, 1, 2]
  },
  T: {
    nombre: "Tecnología y cultura digital", corto: "Tecnología", color: "#007C80",
    descripcion: "Te atraen las herramientas digitales, los datos, las plataformas y la inteligencia artificial.",
    lectura: "Podrías explorar el lado digital de la disciplina: bases de datos, repositorios, bibliotecas digitales y el uso crítico de la inteligencia artificial.",
    actividades: ["Administrar un repositorio digital de investigaciones", "Cuidar la calidad de conjuntos de datos para que otros los reutilicen", "Mejorar la forma en que las personas navegan un sitio o plataforma"],
    areas: [6, 7, 5]
  },
  L: {
    nombre: "Cultura, lectura y aprendizaje", corto: "Cultura y lectura", color: "#A85F00",
    descripcion: "Conectas con las historias, los libros, el aprendizaje y las actividades culturales.",
    lectura: "Tienes afinidad con la mediación: acercar historias y conocimientos a otras personas a través de clubes, muestras, talleres y encuentros.",
    actividades: ["Crear un club de lectura, de cómics o de fanfiction", "Programar ciclos culturales en una biblioteca", "Trabajar con docentes en un centro de recursos para el aprendizaje"],
    areas: [9, 1, 0]
  },
  G: {
    nombre: "Compromiso social y ciudadanía", corto: "Compromiso social", color: "#B52B7A",
    descripcion: "Te importan la inclusión, el acceso a la información para todas las personas, la memoria y el patrimonio.",
    lectura: "Esta área podría interesarte porque entiende el acceso a la información como un derecho y el cuidado de la memoria como una tarea colectiva.",
    actividades: ["Rescatar fotos y relatos de un barrio antes de que se pierdan", "Crear servicios accesibles para personas con discapacidad", "Llevar libros, internet y apoyo a lugares donde casi no llegan"],
    areas: [8, 0, 3]
  }
};

/* Áreas de desempeño (el número de "areas" de arriba es la posición en esta lista, desde 0). */
const AREAS = [
  ["Bibliotecas públicas y comunitarias", "Espacios abiertos donde se aprende, se crea y se accede a internet, lectura y actividades."],
  ["Bibliotecas escolares y centros de recursos para el aprendizaje", "Trabajo junto a docentes para que estudiantes aprendan a investigar y disfruten leer."],
  ["Bibliotecas universitarias y especializadas", "Apoyo experto a la docencia, la investigación y áreas como salud, derecho o ingeniería."],
  ["Archivos y gestión documental", "Organizar y resguardar documentos que sirven de prueba, permiten decidir y dan transparencia."],
  ["Investigación y recuperación de información", "Encontrar, evaluar y sintetizar información para equipos, organizaciones y proyectos."],
  ["Ciencia abierta y comunicación científica", "Ayudar a que las investigaciones se publiquen, se compartan y se puedan reutilizar."],
  ["Gestión de datos e información digital", "Cuidar datos y contenidos digitales para que sean confiables, seguros y fáciles de hallar."],
  ["Tecnologías de información y repositorios", "Bibliotecas digitales, plataformas, metadatos y sistemas que conectan personas con contenidos."],
  ["Patrimonio documental y memoria", "Conservar y difundir colecciones, fotos, mapas y relatos que cuentan quiénes somos."],
  ["Gestión cultural y fomento lector", "Diseñar proyectos, programas y experiencias en torno a la lectura y la cultura."]
];

/* 24 preguntas. Cada alternativa es [dimensión, texto].
   Cada dimensión aparece 16 veces: si editas, mantén ese equilibrio. */
const PREGUNTAS = [
  ["Sábado sin planes. ¿Qué te tienta más?", [["C","Caer en un hilo sobre un misterio sin resolver"],["O","Reordenar mi pieza, mis fotos o mis playlists"],["S","Ayudar a alguien con algo que se me da bien"],["T","Probar una app o herramienta nueva"]]],
  ["Te toca un trabajo en grupo. ¿Qué parte pides?", [["O","Armar la estructura y repartir las tareas"],["T","Hacer algo interactivo, con datos o con IA"],["L","Encontrar ejemplos de libros, series o canciones"],["G","Mostrar a quiénes afecta el tema y por qué importa"]]],
  ["Se vuelve viral una noticia rara. Tú…", [["C","Busco de dónde salió antes de creerla"],["S","Le explico con calma a mi familia qué revisar"],["L","Leo más para entender el contexto"],["G","Pienso a quién puede dañar si es falsa"]]],
  ["Te regalan un curso gratis. ¿Cuál eliges?", [["S","Cómo explicar cosas y hacer buenos talleres"],["T","Cómo funciona la inteligencia artificial"],["L","Narrativas: del libro al videojuego"],["C","Cómo se investiga un caso real"]]],
  ["En tu barrio hay un local vacío. ¿Qué armarías?", [["L","Un rincón de lectura, cómics y cine"],["G","Un punto para hacer trámites y usar internet, abierto a cualquiera"],["O","Un banco de cosas para prestar, con su catálogo"],["T","Un taller con computadores e impresora 3D"]]],
  ["¿Qué frase te suena más a ti?", [["G","Todas las personas deberían poder informarse"],["C","Necesito saber por qué pasan las cosas"],["S","Me gusta cuando alguien entiende gracias a mí"],["O","Cada cosa tiene que poder encontrarse"]]],
  ["Encuentras una caja con fotos antiguas de tu familia.", [["C","Investigo quiénes son y qué pasaba en esa época"],["O","Las ordeno por fecha, persona y lugar"],["T","Las escaneo y creo un álbum digital con buscador"],["G","Grabo a los mayores contando sus recuerdos"]]],
  ["En la feria del colegio, ¿qué stand atiendes?", [["S","El que orienta y responde dudas"],["L","El de intercambio de libros y recomendaciones"],["T","El de juegos digitales y realidad virtual"],["C","El de «¿mito o verdad?»"]]],
  ["Tu serie favorita termina. ¿Qué haces?", [["L","Busco el libro, el cómic o el fanfic"],["T","Edito videos o me meto a wikis y foros de fans"],["S","La comento y se la recomiendo a alguien justo para esa persona"],["O","Armo mi ranking y la cronología completa"]]],
  ["¿Qué problema te gustaría ayudar a resolver?", [["G","Que haya comunidades desconectadas o excluidas"],["T","Que las plataformas sean confusas o injustas"],["C","Que circulen tantas afirmaciones sin pruebas"],["L","Que mucha gente crea que leer es aburrido"]]],
  ["Alguien no logra hacer un trámite en línea.", [["S","Me siento a su lado y lo guío paso a paso"],["O","Le hago una lista clara con los pasos"],["G","Pienso cómo debería ser para que nadie quede fuera"],["T","Pruebo otra ruta o herramienta hasta que funcione"]]],
  ["¿En qué salida te anotas?", [["O","Ver cómo se ordena una bodega llena de objetos de museo"],["C","Visitar un laboratorio y preguntar de todo"],["L","Una feria del libro o un festival cultural"],["G","Un recorrido por la memoria de un barrio"]]],
  ["Vas a viajar. ¿Cuál es tu rol?", [["C","Comparar fuentes para saber qué conviene de verdad"],["O","Armar la planilla con horarios y reservas"],["L","Buscar historias, música y lugares culturales del destino"],["T","Configurar mapas, apps y álbum compartido"]]],
  ["Tienes un canal o cuenta. ¿Sobre qué sería?", [["S","Trucos para estudiar que de verdad ayudan"],["O","Cómo organizar apuntes, tiempo y archivos"],["T","Herramientas digitales que casi nadie conoce"],["G","Historias de personas y lugares que no salen en las noticias"]]],
  ["Un amigo dice «no sé qué leer».", [["L","Le paso tres libros que me marcaron"],["S","Le pregunto qué le gusta y busco algo a su medida"],["C","Investigo reseñas y autores que no conozco"],["G","Le sugiero voces distintas a las de siempre"]]],
  ["¿Qué logro te daría más orgullo?", [["T","Crear una plataforma que use mucha gente"],["O","Convertir un caos en un sistema que funcione"],["S","Que alguien me diga «gracias, ahora puedo solo»"],["L","Que un grupo descubra que le encanta leer"]]],
  ["Hay elecciones en tu centro de estudiantes.", [["G","Me preocupa que todas las voces participen"],["C","Reviso si las propuestas son posibles"],["O","Hago un cuadro comparativo de las listas"],["S","Explico a quienes dudan cómo informarse"]]],
  ["Te dan acceso a un lugar secreto. ¿Cuál abres?", [["L","Una sala con primeras ediciones y manuscritos"],["G","Un archivo con documentos que cuentan una historia silenciada"],["T","El centro de datos donde se guarda media internet"],["C","La carpeta de un caso que nadie ha resuelto"]]],
  ["Para estudiar una materia difícil, tú…", [["C","Contrasto varias fuentes hasta que calza"],["O","Hago mapas conceptuales y esquemas"],["S","La explico en voz alta a otra persona"],["L","La conecto con historias o ejemplos culturales"]]],
  ["¿A qué proyecto te sumarías?", [["T","Una app para encontrar becas y actividades"],["G","Audiolibros para personas ciegas"],["C","Una investigación sobre hábitos de tu generación"],["O","El catálogo de la música de artistas locales"]]],
  ["Tu comunidad quiere celebrar su aniversario.", [["O","Reúno y clasifico los recuerdos que lleguen"],["S","Invito a la gente y la acompaño a participar"],["L","Organizo lecturas, música y exposiciones"],["G","Cuido que aparezcan quienes suelen quedar fuera"]]],
  ["Con una inteligencia artificial, lo primero que haces es…", [["T","Explorar qué más puede hacer"],["C","Comprobar si lo que responde es cierto"],["S","Enseñar a otros a usarla bien"],["G","Preguntarme a quién beneficia y a quién deja fuera"]]],
  ["¿Qué te da más satisfacción?", [["O","Ver una estantería, carpeta o base de datos impecable"],["L","Terminar un libro y quedarme pensando"],["C","Encontrar ese dato que parecía imposible"],["S","Notar que mi ayuda le sirvió a alguien"]]],
  ["En diez años, te gustaría que tu trabajo…", [["T","Estuviera en la frontera de lo digital"],["G","Hiciera una sociedad más justa e informada"],["L","Mantuviera viva la cultura"],["S","Te permitiera acompañar a personas"]]]
];

/* ======================== PARTE 2 · LÓGICA ======================== */
(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const el = (tag, attrs = {}, ...hijos) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) k === "class" ? (n.className = v) : n.setAttribute(k, v);
    n.append(...hijos.filter(h => h != null));
    return n;
  };
  const claves = Object.keys(DIMENSIONES);
  let actual = 0, respuestas = [], orden = [], avance = null;

  const mezclar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function mostrar(id) {
    document.querySelectorAll(".pantalla").forEach(p => p.hidden = p.id !== id);
    window.scrollTo(0, 0);
    if (window.parent !== window) parent.postMessage({ tipo: "orientacion-inicio" }, "*");
    const t = $("#" + id + " [tabindex='-1']"); if (t) t.focus({ preventScroll: true });
  }

  function empezar() {
    actual = 0;
    respuestas = PREGUNTAS.map(() => []);
    orden = PREGUNTAS.map(p => mezclar(p[1].map((_, i) => i)));
    mostrar("cuestionario"); pintarPregunta();
  }

  function pintarPregunta() {
    const [texto, alternativas] = PREGUNTAS[actual], max = CONFIG.maxPorPregunta;
    $("#contador").textContent = `Pregunta ${actual + 1} de ${PREGUNTAS.length}`;
    const barra = $("#progreso"); barra.max = PREGUNTAS.length; barra.value = actual;
    $("#pregunta").textContent = texto;
    const caja = $("#alternativas"); caja.textContent = "";
    orden[actual].forEach(i => {
      const b = el("button", { type: "button", class: "alternativa", "data-i": i, "aria-pressed": "false" }, el("span", {}, alternativas[i][1]));
      b.addEventListener("click", () => {
        if (avance) return;
        const r = respuestas[actual], pos = r.indexOf(i);
        if (max === 1) r.splice(0, 1, i);
        else if (pos >= 0) r.splice(pos, 1); else { r.push(i); if (r.length > max) r.shift(); }
        refrescar();
        // Con una sola elección, pasa sola a la siguiente
        if (max === 1) avance = setTimeout(() => { avance = null; seguir(); }, 350);
      });
      caja.append(b);
    });
    caja.classList.remove("entra"); void caja.offsetWidth; caja.classList.add("entra");
    refrescar();
    $("#pregunta").focus({ preventScroll: true });
  }

  function refrescar() {
    const r = respuestas[actual], max = CONFIG.maxPorPregunta;
    document.querySelectorAll(".alternativa").forEach(b => b.setAttribute("aria-pressed", String(r.includes(+b.dataset.i))));
    const faltan = max - r.length;
    $("#ayuda").textContent = max === 1 ? "Elige la que más te tinque." : faltan === 0 ? "¡Listo! Puedes cambiar tu elección antes de seguir." : `Te faltan ${faltan} por elegir.`;
    $("#siguiente").disabled = faltan > 0;
    $("#siguiente").textContent = actual === PREGUNTAS.length - 1 ? "Ver mi resultado" : "Siguiente";
    $("#anterior").textContent = actual === 0 ? "Salir" : "Anterior";
  }

  function seguir() { if (actual < PREGUNTAS.length - 1) { actual++; pintarPregunta(); } else terminar(); }

  /* Puntuación: cuenta cuántas veces elegiste cada dimensión.
     "nivel" (0 a 100) es relativo a la más elegida y define el largo de las barras. */
  function calcular(resp) {
    const pts = {};
    claves.forEach(k => pts[k] = 0);
    PREGUNTAS.forEach(([, alts], q) => {
      (resp[q] || []).forEach(i => pts[alts[i][0]]++);
    });
    const max = Math.max(1, ...Object.values(pts));
    const lista = claves.map(k => ({ k, ...DIMENSIONES[k], veces: pts[k], nivel: Math.round(100 * pts[k] / max) }))
      .sort((a, b) => b.veces - a.veces);
    // Destacadas: la más elegida y las que quedan a una elección de ella (pueden ser varias).
    const destacadas = lista.filter(d => d.veces > 0 && d.veces >= lista[0].veces - 1);
    return { lista, destacadas, amplio: destacadas.length >= 4 };
  }

  const unir = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + ", además de " + a[a.length - 1];

  let resultado = null;
  const cuantas = n => n === 1 ? "1 vez" : n + " veces";
  function terminar() {
    resultado = calcular(respuestas);
    const { lista, destacadas, amplio } = resultado;
    const principales = amplio ? destacadas.slice(0, 3) : destacadas;
    $("#titulo-resultado").textContent = amplio ? "Tus intereses van en muchas direcciones" :
      `Tienes afinidad con ${unir(principales.map(d => d.corto.toLowerCase()))}`;
    $("#resumen").textContent = amplio
      ? "Varias dimensiones te atraen por igual. Eso calza bien con una disciplina que combina personas, tecnología, cultura e investigación."
      : principales.length > 1 ? "No tienes un solo perfil, y eso es bueno: en esta disciplina esos intereses se cruzan todo el tiempo."
      : "Esta es la dimensión que más se repitió en tus elecciones. Las demás también cuentan: mira el mapa completo.";

    const l = $("#barras"); l.textContent = "";
    lista.forEach(d => {
      const barra = el("div", { class: "riel", "aria-hidden": "true" }, el("i", {}));
      barra.firstChild.style.cssText = `--ancho:${d.nivel}%;background:${d.color}`;
      l.append(el("li", {}, el("div", { class: "fila" }, el("span", {}, d.nombre), el("strong", {}, cuantas(d.veces))), barra));
    });
    dibujarRadar(lista);

    const interp = $("#interpretacion"); interp.textContent = "";
    principales.forEach(d => {
      const art = el("article", { class: "ficha" },
        el("h3", {}, d.nombre), el("p", {}, d.descripcion + " " + d.lectura),
        el("h4", {}, "Actividades que podrías explorar"),
        el("ul", {}, ...d.actividades.map(a => el("li", {}, a))));
      art.style.setProperty("--c", d.color);
      interp.append(art);
    });

    const idx = [];
    for (let i = 0; i < 3; i++) principales.forEach(d => { if (!idx.includes(d.areas[i])) idx.push(d.areas[i]); });
    const areas = $("#mis-areas"); areas.textContent = "";
    idx.slice(0, 5).forEach(i => areas.append(el("li", {}, el("strong", {}, AREAS[i][0]), " " + AREAS[i][1])));

    mostrar("resultados");
    prepararTarjeta();
  }

  /* Mapa de afinidades (radar en SVG, sin librerías). */
  function dibujarRadar(lista) {
    const porClave = Object.fromEntries(lista.map(d => [d.k, d]));
    const cx = 210, cy = 170, R = 115;
    const punto = (i, r) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const poligono = f => claves.map((k, i) => punto(i, f(k)).map(n => n.toFixed(1)).join(",")).join(" ");
    let s = `<svg viewBox="-14 0 448 340" role="img" aria-label="Mapa de afinidades: ${claves.map(k => porClave[k].corto + ": " + cuantas(porClave[k].veces)).join(", ")}">`;
    [.25, .5, .75, 1].forEach(f => s += `<polygon points="${poligono(() => R * f)}" fill="none" stroke="#C9CEEF"/>`);
    claves.forEach((k, i) => { const [x, y] = punto(i, R); s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#C9CEEF"/>`; });
    s += `<polygon class="forma" points="${poligono(k => R * porClave[k].nivel / 100)}" fill="#3446F0" fill-opacity=".22" stroke="#3446F0" stroke-width="3" stroke-linejoin="round"/>`;
    claves.forEach((k, i) => {
      const d = porClave[k], [x, y] = punto(i, R * d.nivel / 100), [tx, ty] = punto(i, R + 20);
      const ancla = Math.abs(tx - cx) < 5 ? "middle" : tx > cx ? "start" : "end";
      const lineas = d.corto === "Compromiso social" ? ["Compromiso", "social"] : d.corto === "Cultura y lectura" ? ["Cultura y", "lectura"] : [d.corto];
      s += `<circle cx="${x}" cy="${y}" r="6" fill="${d.color}"/><text x="${tx}" y="${ty + 4}" text-anchor="${ancla}">${lineas.map((t, n) => `<tspan x="${tx}" dy="${n ? 15 : 0}">${t}</tspan>`).join("")}</text>`;
    });
    $("#radar").innerHTML = s + "</svg>";
  }

  /* ---------- Tarjeta descargable (canvas) ---------- */
  const cargarImagen = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  function lineas(ctx, texto, ancho) {
    const out = []; let l = "";
    texto.split(" ").forEach(p => { const t = l ? l + " " + p : p; if (ctx.measureText(t).width > ancho && l) { out.push(l); l = p; } else l = t; });
    return out.concat(l);
  }

  async function crearTarjeta(formato, conLogo = true) {
    const W = 1080, H = formato === "historia" ? 1920 : 1350;
    await Promise.all([document.fonts.load("800 80px Bricolage"), document.fonts.load("400 40px Atkinson"), document.fonts.load("700 40px Atkinson")]).catch(() => {});
    const logo = conLogo ? await cargarImagen(CONFIG.logo) : null;
    const c = el("canvas"); c.width = W; c.height = H;
    const x = c.getContext("2d");
    x.fillStyle = "#161B4E"; x.fillRect(0, 0, W, H);
    const extra = (H - 1350) / 2;
    const escribir = (t, px, py, fuente, color, ancho, alto) => {
      x.font = fuente; x.fillStyle = color;
      lineas(x, t, ancho).forEach(l => { x.fillText(l, px, py); py += alto; });
      return py;
    };
    let y = escribir(CONFIG.nombre, 80, 130 + extra * .5, "800 76px Bricolage, sans-serif", "#fff", 920, 82);
    y = escribir("Mis principales afinidades", 80, y + 26, "400 38px Atkinson, sans-serif", "#FFD23F", 920, 46);

    // Estantería: un lomo por dimensión, con la altura según la afinidad
    const base = 800 + extra, porClave = Object.fromEntries(resultado.lista.map(d => [d.k, d]));
    claves.forEach((k, i) => {
      const d = porClave[k], h = 80 + d.nivel * 3.4, px = 80 + i * 156;
      x.fillStyle = d.color; x.strokeStyle = "#fff"; x.lineWidth = 5;
      x.beginPath(); x.roundRect(px, base - h, 136, h, [16, 16, 0, 0]); x.fill(); x.stroke();
    });
    x.fillStyle = "#FFD23F"; x.fillRect(56, base, W - 112, 18);

    y = base + 90 + extra * .2;
    resultado.destacadas.slice(0, 3).forEach(d => {
      x.fillStyle = d.color; x.strokeStyle = "#fff"; x.lineWidth = 4;
      x.beginPath(); x.arc(100, y - 14, 18, 0, 7); x.fill(); x.stroke();
      y = escribir(d.nombre, 140, y, "700 40px Atkinson, sans-serif", "#fff", 860, 46) + 18;
    });
    escribir(CONFIG.fraseTarjeta, 80, H - 225 - extra * .5, "400 36px Atkinson, sans-serif", "#FFD23F", 920, 44);

    x.fillStyle = "#fff"; x.fillRect(0, H - 140, W, 140);
    let tx = 80;
    if (logo) { const h = 90, w = Math.min(260, h * logo.width / logo.height || h); x.drawImage(logo, tx, H - 115, w, w * logo.height / logo.width || h); tx += w + 30; }
    escribir(CONFIG.organizacion, tx, H - 80, "700 32px Atkinson, sans-serif", "#161B4E", W - tx - 40, 38);
    if (/^https?:/.test(enlace())) escribir(enlace().replace(/^https?:\/\//, "").replace(/\/$/, ""), tx, H - 38, "400 26px Atkinson, sans-serif", "#3446F0", W - tx - 40, 30);

    try {
      return await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error("sin imagen")), "image/png"));
    } catch (e) {
      // Al abrir index.html como archivo local, el logo puede bloquear la exportación.
      if (conLogo) return crearTarjeta(formato, false);
      throw e;
    }
  }

  let tarjeta = null, urlPrevia = null, turno = 0;
  const formato = () => $("input[name=formato]:checked").value;
  async function prepararTarjeta() {
    const mio = ++turno; tarjeta = null;
    $("#descargar").disabled = $("#compartir-tarjeta").disabled = true;
    try {
      const blob = await crearTarjeta(formato());
      if (mio !== turno) return;
      tarjeta = new File([blob], "mi-afinidad-bibliotecologia.png", { type: "image/png" });
      if (urlPrevia) URL.revokeObjectURL(urlPrevia);
      urlPrevia = URL.createObjectURL(blob);
      $("#previa").src = urlPrevia;
      $("#descargar").disabled = $("#compartir-tarjeta").disabled = false;
    } catch (e) { aviso("No pudimos crear la tarjeta en este navegador. Puedes tomar una captura de pantalla."); }
  }

  function descargar() {
    const a = el("a", { href: urlPrevia, download: tarjeta.name });
    document.body.append(a); a.click(); a.remove();
    aviso("Tarjeta descargada.");
  }

  /* ---------- Compartir ---------- */
  function enlace() { return CONFIG.urlPublica || location.href.split("#")[0]; }

  let temporizador;
  function aviso(t) {
    const a = $("#aviso"); a.textContent = t; a.classList.add("visible");
    clearTimeout(temporizador); temporizador = setTimeout(() => a.classList.remove("visible"), 4500);
  }

  async function copiar() {
    try { await navigator.clipboard.writeText(enlace()); aviso("Enlace copiado."); }
    catch { window.prompt("Copia este enlace:", enlace()); }
  }

  const whatsapp = texto => window.open("https://wa.me/?text=" + encodeURIComponent(texto), "_blank", "noopener");

  async function compartirEnlace() {
    if (navigator.share) {
      try { await navigator.share({ title: CONFIG.nombre, text: CONFIG.bajada, url: enlace() }); return; }
      catch (e) { if (e.name === "AbortError") return; }
    }
    copiar();
  }

  async function compartirTarjeta() {
    const datos = { files: [tarjeta], title: CONFIG.nombre, text: `${CONFIG.bajada}: ${enlace()}` };
    if (navigator.canShare && navigator.canShare(datos)) {
      try { await navigator.share(datos); return; }
      catch (e) { if (e.name === "AbortError") return; }
    }
    descargar();
    aviso("Tarjeta descargada: súbela a Instagram, Facebook u otra red desde tus fotos o descargas.");
  }

  /* ---------- Inicio ---------- */
  document.querySelectorAll("[data-empezar]").forEach(b => b.addEventListener("click", empezar));
  $("#anterior").addEventListener("click", () => { clearTimeout(avance); avance = null; if (actual === 0) return mostrar("inicio"); actual--; pintarPregunta(); });
  $("#siguiente").addEventListener("click", () => { if (!avance) seguir(); });
  $("#descargar").addEventListener("click", descargar);
  $("#compartir-tarjeta").addEventListener("click", compartirTarjeta);
  $("#whatsapp").addEventListener("click", () => whatsapp(`Mis afinidades: ${unir(resultado.destacadas.slice(0, 3).map(d => d.corto.toLowerCase()))}. ¿Cuáles son las tuyas? ${enlace()}`));
  $("#whatsapp-inicio").addEventListener("click", () => whatsapp(`${CONFIG.nombre} ${enlace()}`));
  $("#facebook").addEventListener("click", () => window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(enlace()), "_blank", "noopener"));
  document.querySelectorAll("[data-compartir]").forEach(b => b.addEventListener("click", compartirEnlace));
  document.querySelectorAll("[data-copiar]").forEach(b => b.addEventListener("click", copiar));
  document.querySelectorAll("input[name=formato]").forEach(r => r.addEventListener("change", prepararTarjeta));

  document.querySelectorAll("img[data-logo]").forEach(i => { i.src = CONFIG.logo; i.alt = "Logotipo del " + CONFIG.organizacion; });
  AREAS.forEach(([t, d]) => $("#todas-las-areas").append(el("li", {}, el("h3", {}, t), el("p", {}, d))));
  const a = CONFIG.avisoAdmision;
  if (a && Date.now() <= Date.parse(a.hasta)) { $("#admision").textContent = a.texto; $("#admision").hidden = false; }

  // Si está incrustado en un iframe (web del CBC), informa su altura para ajustarlo.
  if (window.parent !== window && "ResizeObserver" in window)
    new ResizeObserver(() => parent.postMessage({ tipo: "orientacion-altura", alto: document.body.scrollHeight }, "*")).observe(document.body);
})();
