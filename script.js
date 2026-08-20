/* =======================================================
   CONFIGURA AQUÍ TU NEGOCIO
   ======================================================= */

// 1) Tu número de WhatsApp con código de país, SIN + ni espacios
//    Ejemplo México: "5219991234567"
const WHATSAPP_NUMBER = "5219991075392"; // <-- CAMBIA ESTE NÚMERO


/* =======================================================
   CATEGORÍAS — el orden de esta lista es el orden en que
   aparecen las secciones en la página. No necesitas tocar
   esto salvo que quieras renombrar o reordenar categorías.
   El "id" de cada una debe coincidir con el campo "categoria"
   que le pongas a cada producto más abajo.
   ======================================================= */
const CATEGORIAS = [
  { id: "labial",      nombre: "Labiales" },
  { id: "libreta",     nombre: "Libretas" },
  { id: "esponjitas",  nombre: "Esponjitas" },
  { id: "papelitos",   nombre: "Papelitos absorbentes" },
  { id: "rimel",       nombre: "Rímel" },
  { id: "primer",      nombre: "Primer" },
  { id: "blush",       nombre: "Blush" },
  { id: "playera",     nombre: "Playeras" },
  { id: "impermeable", nombre: "Impermeables" },
  { id: "exfoliador",  nombre: "Exfoliadores" }
];

/* =======================================================
   INVENTARIO — administra TODOS tus productos aquí
   =======================================================

   Cada producto acepta:
     id          -> número único (no lo repitas)
     nombre      -> texto
     imagenes    -> pon de 1 a 4 fotos, UNA POR LÍNEA, así:
                      imagenes: [
                        "img/foto-1.jpg",
                        "img/foto-2.jpg",
                        "img/foto-3.jpg",
                        "img/foto-4.jpg"
                      ],
                    Con 3 o 4 fotos el cliente puede tocar la
                    imagen y verla en grande, deslizando entre
                    todas (galería a pantalla completa).
                    Las fotos que no carguen se descartan solas;
                    si NINGUNA foto del producto carga, el
                    producto completo NO aparece en la tienda
                    (no se muestra roto ni vacío).
     precio      -> número
     descripcion -> texto corto
     categoria   -> debe ser uno de los "id" de CATEGORIAS de arriba
                    (ej. "labial", "playera", "exfoliador"...)
     colores     -> arreglo de textos, o [] si no aplica
     tallas      -> arreglo de textos, o [] si no aplica.
                    Si el producto tiene tallas, el cliente está
                    OBLIGADO a elegir una antes de agregarlo.
     etiqueta    -> texto corto opcional para un badge
                    (ej. "Nuevo", "Últimas piezas"). Déjalo "" si no quieres.

   Si una categoría no tiene ningún producto con al menos una
   imagen válida, esa sección completa se oculta sola y no
   ocupa espacio. Puedes agregar cuantos productos quieras
   por categoría.

   OJO: revisa que cada ruta de imagen exista tal cual (mismas
   mayúsculas, espacios y extensión .jpg/.jpeg/.png). Una ruta
   sin extensión (ej. "img/Primer" en vez de "img/Primer.jpeg")
   nunca va a cargar — abre la consola del navegador (F12) para
   ver avisos de qué imágenes no cargaron.
   ======================================================= */

const productos = [
  {
    id: 1,
    nombre: "LIP SET",
    imagenes: [
      "img/lip set.jpeg",
      "img/lip set1.jpeg",
      "img/lip set2.jpeg"
    ],
    precio: 85,
    descripcion: "2 en 1.",
    categoria: "labial",
    colores: ["Rojo clásico", "Rojo Vino"],
    tallas: [],
    etiqueta: "Más pedido"
  },
  {
    id: 2,
    nombre: "MINI LIBRETAS",
    imagenes: [
      "img/Mini Libreta.jpeg",
      "img/ML 1.jpeg",
      "img/ML 2.jpeg",
      "img/ML 3.jpeg",
      "img/ML 4.jpeg"
    ],
    precio: 10,
    descripcion: "Ideal para apuntes diarios o planeación.",
    categoria: "libreta",
    colores: ["Azul", "Verde", "Amarillo", "Rojo"],
    tallas: [],
    etiqueta: ""
  },
  {
    id: 3,
    nombre: "Set de Esponjitas y Borlas para Maquillaje",
    imagenes: [
      "img/Pack esponjitas.jpeg",
      "img/EB 1.jpeg",
      "img/esponjitas-3.jpg"
    ],
    precio: 35,
    descripcion: "Difuminado uniforme para base y corrector.",
    categoria: "esponjitas",
    colores: [],
    tallas: [],
    etiqueta: "Nuevo"
  },
  {
    id: 4,
    nombre: "Papelitos Absorbentes de Grasa",
    imagenes: [
      "img/Papelitos absorbentes.jpeg",
      "img/PA1.jpeg",
      "img/PA2.jpeg",
      "img/PA3.jpeg"
    ],
    precio: 20,
    descripcion: "Controlan el brillo de tu piel.",
    categoria: "papelitos",
    colores: [],
    tallas: [],
    etiqueta: ""
  },
  {
    id: 5,
    nombre: "Rímel prosa",
    imagenes: [
      "img/Rimel prosa.jpeg",
      "img/RP1.jpeg",
      "img/RP2.jpeg",
      "img/RP3.jpeg"
    ],
    precio: 45,
    descripcion: "Pestañas con volumen y curvatura todo el día.",
    categoria: "rimel",
    colores: ["Maxi Volumen T.Morada", "Profesional silicon Cafe T.Cafe", "Maxi Volumen Silicpn T.Rosa"],
    tallas: [],
    etiqueta: ""
  },
  {
    id: 6,
    nombre: "Primer Adios",
    imagenes: [
      "img/Primer.jpeg",
      "img/primer-2.jpg"
    ],
    precio: 22,
    descripcion: "Prepara la piel y hace que el maquillaje dure más.",
    categoria: "primer",
    colores: [],
    tallas: [],
    etiqueta: ""
  },
  {
    id: 7,
    nombre: "Blush y Contorno en barra",
    imagenes: [
      "img/Blush.jpeg",
      "img/Blush1.jpeg",
      "img/Blush2.jpeg",
      "img/Blush3.jpeg"
    ],
    precio: 35,
    descripcion: "Color natural para un efecto recién levantada.",
    categoria: "blush",
    colores: ["Rosa", "Morado", "Naranja", "Rosa claro", "Azul"],
    tallas: [],
    etiqueta: ""
  },
  {
    id: 8,
    nombre: "Playera",
    imagenes: [
      "img/playera.jpeg",
      "img/playera1.jpg"
    ],
    precio: 100,
    descripcion: "100% Algodón suave, corte cómodo.",
    categoria: "playera",
    colores: [],
    tallas: ["S/M"],
    etiqueta: ""
  },
  {
    id: 9,
    nombre: "Impermeable de Zapato",
    imagenes: [
      "img/Impermeable.jpeg",
      "img/impermeable-2.jpg",
      "img/impermeable-3.jpg"
    ],
    precio: 25,
    descripcion: "Te protege de la lluvia sin pesar en la mochila.",
    categoria: "impermeable",
    colores: ["Negro"],
    tallas: [],
    etiqueta: ""
  },
  {
    id: 10,
    nombre: "Exfoliante y Balsamo Sabor Cafe E.L.F",
    imagenes: [
      "",
      ""
    ],
    precio: 180,
    descripcion: "Piel suave y renovada desde la primera vez.",
    categoria: "exfoliador",
    colores: [],
    tallas: [],
    etiqueta: "Nuevo"
  }
];

// Límite razonable de piezas por línea del carrito (ya no depende de stock).
const CANTIDAD_MAXIMA_POR_LINEA = 20;


/* =======================================================
   NO NECESITAS TOCAR NADA DE AQUÍ HACIA ABAJO
   ======================================================= */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let carrito = []; // cada línea: { id, nombre, precio, imagen, color, talla, cantidad }

// Guarda, por id de producto, la lista de imágenes que sí cargaron (en orden).
const imagenesValidasPorProducto = new Map();

const categoriasWrap = document.getElementById("productos");

const cartBtn = document.getElementById("cartBtn");
const ctaCartBtn = document.getElementById("ctaCart");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItemsEl = document.getElementById("cartItems");
const cartEmptyEl = document.getElementById("cartEmpty");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const sendWhatsappBtn = document.getElementById("sendWhatsapp");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const footerWhatsapp = document.getElementById("footerWhatsapp");
const yearEl = document.getElementById("year");

// Estado de selección (color / talla / cantidad) de cada tarjeta de producto,
// guardado por id de producto. Todo se pide directo desde la tarjeta.
const estadoTarjetas = new Map();

function money(n) {
  return "$" + Math.round(n).toLocaleString("es-MX");
}

/* ===== Precarga de imágenes: solo entran a la tienda las que sí cargan ===== */
function precargarImagen(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => {
      console.warn(`Selah: no se pudo cargar la imagen "${src}". Revisa que el archivo exista en esa ruta exacta (mayúsculas, espacios y extensión .jpg/.jpeg/.png deben coincidir).`);
      resolve(false);
    };
    img.src = src;
  });
}

async function obtenerImagenesValidas(p) {
  const candidatas = (p.imagenes || []).filter(src => src && src.trim() !== "");
  if (candidatas.length === 0) return [];
  const resultados = await Promise.all(candidatas.map(precargarImagen));
  return candidatas.filter((_, i) => resultados[i]);
}

/* =======================================================
   MINIATURA DE PRODUCTO (carrusel simple, sin gestos táctiles)
   ======================================================= */

function construirMiniaturaHTML(images) {
  const slides = images.map((src, i) => `<div class="ic-slide"><img src="${src}" loading="${i === 0 ? "eager" : "lazy"}" decoding="async" alt=""></div>`).join("");
  const controles = images.length > 1 ? `
    <button type="button" class="ic-arrow ic-arrow--prev always-visible" aria-label="Imagen anterior">‹</button>
    <button type="button" class="ic-arrow ic-arrow--next always-visible" aria-label="Imagen siguiente">›</button>
    <div class="ic-dots">${images.map(() => `<span class="ic-dot"></span>`).join("")}</div>
  ` : "";
  const lupa = `
    <span class="ic-zoom-hint" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
    </span>`;
  return `<div class="ic">${lupa}<div class="ic-track">${slides}</div>${controles}</div>`;
}

function activarMiniatura(icEl, totalImagenes, onAbrir) {
  const track = icEl.querySelector(".ic-track");

  if (totalImagenes <= 1) {
    icEl.addEventListener("click", () => onAbrir(0));
    return { destroy() {}, indiceActual: () => 0 };
  }

  const dots = icEl.querySelectorAll(".ic-dot");
  const btnPrev = icEl.querySelector(".ic-arrow--prev");
  const btnNext = icEl.querySelector(".ic-arrow--next");
  const autoplayMs = 4200;

  let indice = 0;
  let timer = null;

  function pintar() {
    track.style.transform = `translateX(-${indice * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === indice));
  }

  function irA(nuevoIndice) {
    indice = (nuevoIndice + totalImagenes) % totalImagenes;
    pintar();
  }

  function reiniciarAutoplay() {
    if (prefersReducedMotion) return;
    clearInterval(timer);
    timer = setInterval(() => irA(indice + 1), autoplayMs);
  }

  btnPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    irA(indice - 1);
    reiniciarAutoplay();
  });
  btnNext.addEventListener("click", (e) => {
    e.stopPropagation();
    irA(indice + 1);
    reiniciarAutoplay();
  });

  icEl.addEventListener("click", () => onAbrir(indice));

  icEl.addEventListener("mouseenter", () => clearInterval(timer));
  icEl.addEventListener("mouseleave", reiniciarAutoplay);

  pintar();
  reiniciarAutoplay();

  return {
    destroy() { clearInterval(timer); },
    indiceActual: () => indice
  };
}

/* =======================================================
   LIGHTBOX — galería a pantalla completa
   ======================================================= */

const lightboxEl = document.getElementById("lightbox");
const lightboxStage = document.getElementById("lightboxStage");
const lightboxTrack = document.getElementById("lightboxTrack");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxDots = document.getElementById("lightboxDots");

let lb = {
  imagenes: [],
  nombre: "",
  indice: 0,
  zoomActivo: false
};

function lightboxPintar() {
  lightboxTrack.style.transform = `translateX(-${lb.indice * 100}%)`;
  lightboxDots.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === lb.indice));
  const total = lb.imagenes.length;
  lightboxCaption.textContent = total > 1 ? `${lb.nombre} · ${lb.indice + 1}/${total}` : lb.nombre;
  lightboxPrev.classList.toggle("is-hidden", total <= 1);
  lightboxNext.classList.toggle("is-hidden", total <= 1);
}

function lightboxIrA(nuevoIndice) {
  quitarZoomImagenActual();
  lb.indice = (nuevoIndice + lb.imagenes.length) % lb.imagenes.length;
  lightboxPintar();
}

function quitarZoomImagenActual() {
  lightboxTrack.querySelectorAll("img.is-zoomed").forEach(img => {
    img.classList.remove("is-zoomed");
    img.style.transform = "";
  });
  lb.zoomActivo = false;
}

function alternarZoom(img, clientX, clientY) {
  if (img.classList.contains("is-zoomed")) {
    img.classList.remove("is-zoomed");
    img.style.transform = "";
    lb.zoomActivo = false;
    return;
  }
  const rect = img.getBoundingClientRect();
  const originX = ((clientX - rect.left) / rect.width) * 100;
  const originY = ((clientY - rect.top) / rect.height) * 100;
  img.style.transformOrigin = `${originX}% ${originY}%`;
  img.classList.add("is-zoomed");
  img.style.transform = "scale(2.2)";
  lb.zoomActivo = true;
}

function abrirLightbox(imagenes, nombre, indiceInicial) {
  lb.imagenes = imagenes;
  lb.nombre = nombre;
  lb.indice = indiceInicial || 0;
  lb.zoomActivo = false;

  lightboxTrack.innerHTML = imagenes.map((src, i) => `
    <div class="lightbox-slide">
      <img src="${src}" alt="${nombre}" loading="${i === lb.indice ? "eager" : "lazy"}" decoding="async">
    </div>
  `).join("");
  lightboxDots.innerHTML = imagenes.length > 1
    ? imagenes.map(() => `<span class="dot"></span>`).join("")
    : "";

  lightboxTrack.classList.add("no-transition");
  lightboxPintar();
  requestAnimationFrame(() => lightboxTrack.classList.remove("no-transition"));

  lightboxEl.classList.add("active");
  lightboxEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  lightboxTrack.querySelectorAll(".lightbox-slide img").forEach(img => {
    let ultimoToque = 0;
    img.addEventListener("click", (e) => {
      if (lb.arrastreHorizontal) return;
      const ahora = Date.now();
      if (ahora - ultimoToque < 320) {
        alternarZoom(img, e.clientX, e.clientY);
      }
      ultimoToque = ahora;
    });
  });
}

function cerrarLightbox() {
  lightboxEl.classList.remove("active");
  lightboxEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  quitarZoomImagenActual();
  clearTimeout(lb._cleanupTimer);
  lb._cleanupTimer = setTimeout(() => { lightboxTrack.innerHTML = ""; }, 320);
}

lightboxClose.addEventListener("click", cerrarLightbox);
lightboxPrev.addEventListener("click", () => lightboxIrA(lb.indice - 1));
lightboxNext.addEventListener("click", () => lightboxIrA(lb.indice + 1));

lightboxEl.addEventListener("click", (e) => {
  if (e.target === lightboxEl) cerrarLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightboxEl.classList.contains("active")) return;
  if (e.key === "Escape") cerrarLightbox();
  if (e.key === "ArrowLeft") lightboxIrA(lb.indice - 1);
  if (e.key === "ArrowRight") lightboxIrA(lb.indice + 1);
});

let lbTouchStartX = 0, lbTouchStartY = 0, lbArrastrando = false;
lightboxStage.addEventListener("touchstart", (e) => {
  if (e.touches.length > 1) return;
  const t = e.touches[0];
  lbTouchStartX = t.clientX;
  lbTouchStartY = t.clientY;
  lbArrastrando = true;
  lb.arrastreHorizontal = false;
}, { passive: true });

lightboxStage.addEventListener("touchmove", (e) => {
  if (!lbArrastrando || lb.zoomActivo || e.touches.length > 1) return;
  const t = e.touches[0];
  const dx = t.clientX - lbTouchStartX;
  const dy = t.clientY - lbTouchStartY;
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
    lb.arrastreHorizontal = true;
  }
}, { passive: true });

lightboxStage.addEventListener("touchend", (e) => {
  if (!lbArrastrando) return;
  lbArrastrando = false;
  if (lb.zoomActivo) return;
  const dx = e.changedTouches[0].clientX - lbTouchStartX;
  if (lb.arrastreHorizontal && Math.abs(dx) > 50) {
    lightboxIrA(dx < 0 ? lb.indice + 1 : lb.indice - 1);
  }
  setTimeout(() => { lb.arrastreHorizontal = false; }, 50);
});

/* ===== Tarjeta de producto (con toda la info y el pedido inline) ===== */

function opcionesTarjetaHTML(lista, tipo) {
  if (!lista || lista.length === 0) return "";
  const etiqueta = tipo === "color" ? "Color" : "Talla";
  return `
    <div class="card-field" data-tipo="${tipo}">
      <span class="card-label">${etiqueta}</span>
      <div class="card-options" data-tipo="${tipo}">
        ${lista.map((valor, i) => `<button type="button" class="card-option ${tipo === "color" && i === 0 ? "active" : ""}" data-valor="${valor}">${valor}</button>`).join("")}
      </div>
    </div>
  `;
}

function tarjetaHTML(p, imagenes) {
  return `
    <div class="product-card reveal" data-id="${p.id}">
      <div class="product-image">
        ${construirMiniaturaHTML(imagenes)}
        ${p.etiqueta ? `<span class="product-badge">${p.etiqueta}</span>` : ""}
      </div>
      <div class="product-body">
        <h3 class="product-name">${p.nombre}</h3>
        ${p.descripcion ? `<p class="product-desc">${p.descripcion}</p>` : ""}
        <div class="product-price">${money(p.precio)}</div>

        ${opcionesTarjetaHTML(p.colores, "color")}
        ${opcionesTarjetaHTML(p.tallas, "talla")}

        <p class="card-warning">Elige una talla para continuar.</p>

        <div class="card-footer-row">
          <div class="qty-stepper">
            <button type="button" data-action="minus" aria-label="Quitar uno">−</button>
            <span data-role="qty">1</span>
            <button type="button" data-action="plus" aria-label="Agregar uno">+</button>
          </div>
          <button type="button" class="btn-primary add-btn" data-role="add">Agregar</button>
        </div>
      </div>
    </div>
  `;
}

function activarControlesTarjeta(card, p, imagenes) {
  estadoTarjetas.set(p.id, {
    color: p.colores && p.colores.length ? p.colores[0] : null,
    talla: null,
    qty: 1
  });

  const warningEl = card.querySelector(".card-warning");
  const qtyEl = card.querySelector('[data-role="qty"]');
  const addBtn = card.querySelector('[data-role="add"]');

  card.querySelectorAll(".card-options").forEach(grupo => {
    const tipo = grupo.dataset.tipo;
    grupo.querySelectorAll(".card-option").forEach(btn => {
      btn.addEventListener("click", () => {
        grupo.querySelectorAll(".card-option").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const estado = estadoTarjetas.get(p.id);
        if (tipo === "color") estado.color = btn.dataset.valor;
        if (tipo === "talla") {
          estado.talla = btn.dataset.valor;
          warningEl.classList.remove("show");
        }
      });
    });
  });

  card.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener("click", () => {
      const estado = estadoTarjetas.get(p.id);
      const delta = btn.dataset.action === "plus" ? 1 : -1;
      const nueva = estado.qty + delta;
      if (nueva >= 1 && nueva <= CANTIDAD_MAXIMA_POR_LINEA) {
        estado.qty = nueva;
        qtyEl.textContent = estado.qty;
      }
    });
  });

  addBtn.addEventListener("click", () => {
    const estado = estadoTarjetas.get(p.id);

    if (p.tallas && p.tallas.length > 0 && !estado.talla) {
      warningEl.classList.add("show");
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    addToCart(p, estado.color, estado.talla, estado.qty, imagenes[0]);

    const textoOriginal = addBtn.textContent;
    addBtn.textContent = "Agregado ✓";
    addBtn.classList.add("is-added");
    clearTimeout(addBtn._resetTimer);
    addBtn._resetTimer = setTimeout(() => {
      addBtn.textContent = textoOriginal;
      addBtn.classList.remove("is-added");
    }, 1300);

    estado.qty = 1;
    qtyEl.textContent = "1";
  });
}

function seccionCategoriaHTML(cat) {
  return `
    <section class="products-section" id="cat-${cat.id}" hidden>
      <div class="section-heading reveal">
        <h2>${cat.nombre}</h2>
      </div>
      <div class="carousel-wrap">
        <button type="button" class="carousel-btn carousel-btn--prev" aria-label="Anterior en ${cat.nombre}" hidden>‹</button>
        <div class="carousel-track-wrap">
          <div class="carousel-track"></div>
        </div>
        <button type="button" class="carousel-btn carousel-btn--next" aria-label="Siguiente en ${cat.nombre}" hidden>›</button>
      </div>
      <div class="carousel-dots"></div>
    </section>
  `;
}

function crearCarrusel(section) {
  const track = section.querySelector(".carousel-track");
  const btnPrev = section.querySelector(".carousel-btn--prev");
  const btnNext = section.querySelector(".carousel-btn--next");
  const dotsEl = section.querySelector(".carousel-dots");

  function anchoDesplazamiento() {
    const card = track.querySelector(".product-card");
    if (!card) return 300;
    const estilos = getComputedStyle(track);
    const gap = parseFloat(estilos.columnGap || estilos.gap || 20);
    return card.getBoundingClientRect().width + gap;
  }

  function mover(direccion) {
    track.scrollBy({ left: anchoDesplazamiento() * direccion, behavior: "smooth" });
  }

  function actualizarDots(total) {
    if (total <= 1) {
      dotsEl.innerHTML = "";
      dotsEl.hidden = true;
      return;
    }
    if (dotsEl.children.length !== total) {
      dotsEl.innerHTML = Array.from({ length: total }, () => `<span class="dot"></span>`).join("");
    }
    dotsEl.hidden = btnPrev.hidden;
    const cardWidth = anchoDesplazamiento();
    const indiceActivo = Math.round(track.scrollLeft / cardWidth);
    [...dotsEl.children].forEach((dot, i) => dot.classList.toggle("active", i === indiceActivo));
  }

  function actualizarEstado() {
    const total = track.querySelectorAll(".product-card").length;
    const necesitaControles = total > 1 && track.scrollWidth > track.clientWidth + 4;
    btnPrev.hidden = !necesitaControles;
    btnNext.hidden = !necesitaControles;
    const maxScroll = track.scrollWidth - track.clientWidth - 2;
    btnPrev.classList.toggle("is-disabled", track.scrollLeft <= 2);
    btnNext.classList.toggle("is-disabled", track.scrollLeft >= maxScroll);
    actualizarDots(total);
  }

  btnPrev.addEventListener("click", () => mover(-1));
  btnNext.addEventListener("click", () => mover(1));

  let scrollTimeout;
  track.addEventListener("scroll", () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(actualizarEstado, 60);
  }, { passive: true });

  let isDown = false, startX = 0, scrollStart = 0, movio = false;
  track.addEventListener("mousedown", (e) => {
    isDown = true; movio = false;
    track.classList.add("dragging");
    startX = e.pageX;
    scrollStart = track.scrollLeft;
  });
  window.addEventListener("mouseup", () => { isDown = false; track.classList.remove("dragging"); });
  track.addEventListener("mouseleave", () => { isDown = false; track.classList.remove("dragging"); });
  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const delta = e.pageX - startX;
    if (Math.abs(delta) > 5) movio = true;
    track.scrollLeft = scrollStart - delta;
  });
  track.addEventListener("click", (e) => {
    if (movio) { e.stopPropagation(); e.preventDefault(); }
  }, true);

  window.addEventListener("resize", actualizarEstado);
  requestAnimationFrame(actualizarEstado);
}

/* ===== Procesa UNA categoría: precarga sus imágenes y pinta sus tarjetas.
   Se usa junto con Promise.all en renderProducts para que TODAS las
   categorías carguen sus fotos al mismo tiempo, en vez de esperar una
   por una (que era lo que hacía que la página se sintiera "congelada
   por partes" en celular). ===== */
async function procesarCategoria(cat) {
  const section = document.getElementById(`cat-${cat.id}`);
  const candidatos = productos.filter(p => p.categoria === cat.id && (p.imagenes || []).some(src => src && src.trim() !== ""));

  if (candidatos.length === 0) {
    section.hidden = true;
    return false;
  }

  const conImagenes = await Promise.all(candidatos.map(async p => {
    const validas = await obtenerImagenesValidas(p);
    imagenesValidasPorProducto.set(p.id, validas);
    return { p, validas };
  }));
  const validos = conImagenes.filter(x => x.validas.length > 0);

  if (validos.length === 0) {
    section.hidden = true;
    return false;
  }

  section.hidden = false;

  const track = section.querySelector(".carousel-track");
  track.innerHTML = validos.map(x => tarjetaHTML(x.p, x.validas)).join("");

  track.querySelectorAll(".product-card").forEach(card => {
    const id = Number(card.dataset.id);
    const validas = imagenesValidasPorProducto.get(id) || [];
    const producto = productos.find(prod => prod.id === id);
    const icEl = card.querySelector(".ic");

    if (icEl && producto) {
      activarMiniatura(icEl, validas.length, (indiceActual) => {
        abrirLightbox(validas, producto.nombre, indiceActual);
      });
    }

    if (producto) activarControlesTarjeta(card, producto, validas);
  });

  section.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.06}s`;
    observer.observe(el);
  });

  crearCarrusel(section);
  return true;
}

async function renderProducts() {
  categoriasWrap.innerHTML = CATEGORIAS.map(seccionCategoriaHTML).join("");

  // Todas las categorías se procesan EN PARALELO (antes se hacía una
  // por una con un for...of + await, lo que causaba que la página se
  // sintiera congelada sección por sección en conexiones lentas).
  const resultados = await Promise.all(CATEGORIAS.map(procesarCategoria));

  categoriasWrap.hidden = !resultados.some(Boolean);
}

/* ===== Carrito ===== */
function claveCarrito(id, color, talla) {
  return [id, color || "", talla || ""].join("|");
}

function addToCart(producto, color, talla, cantidad, imagenPortada) {
  const clave = claveCarrito(producto.id, color, talla);
  const item = carrito.find(i => i.clave === clave);
  if (item) {
    item.cantidad = Math.min(item.cantidad + cantidad, CANTIDAD_MAXIMA_POR_LINEA);
  } else {
    carrito.push({
      clave,
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: imagenPortada || (producto.imagenes && producto.imagenes[0]) || "",
      color: color || "",
      talla: talla || "",
      cantidad: Math.min(cantidad, CANTIDAD_MAXIMA_POR_LINEA)
    });
  }
  renderCart();
}

function changeQty(clave, delta) {
  const item = carrito.find(i => i.clave === clave);
  if (!item) return;

  item.cantidad = Math.min(item.cantidad + delta, CANTIDAD_MAXIMA_POR_LINEA);
  if (item.cantidad <= 0) {
    carrito = carrito.filter(i => i.clave !== clave);
  }
  renderCart();
}

let totalMostrado = 0;
let totalAnimFrame = null;
function animateTotal(nuevoTotal) {
  if (prefersReducedMotion) {
    cartTotalEl.textContent = money(nuevoTotal);
    totalMostrado = nuevoTotal;
    return;
  }
  if (totalAnimFrame) cancelAnimationFrame(totalAnimFrame);
  const inicio = totalMostrado;
  const cambio = nuevoTotal - inicio;
  const duracion = 420;
  const t0 = performance.now();

  function paso(ahora) {
    const progreso = Math.min((ahora - t0) / duracion, 1);
    const ease = 1 - Math.pow(1 - progreso, 3);
    const valor = inicio + cambio * ease;
    cartTotalEl.textContent = money(valor);
    if (progreso < 1) {
      totalAnimFrame = requestAnimationFrame(paso);
    } else {
      totalMostrado = nuevoTotal;
    }
  }
  totalAnimFrame = requestAnimationFrame(paso);
}

function renderCart() {
  const totalItems = carrito.reduce((sum, i) => sum + i.cantidad, 0);
  cartCountEl.textContent = totalItems;
  cartCountEl.classList.remove("pop");
  void cartCountEl.offsetWidth;
  cartCountEl.classList.add("pop");
  cartBtn.classList.toggle("has-items", totalItems > 0);

  if (carrito.length === 0) {
    cartItemsEl.innerHTML = "";
    cartItemsEl.appendChild(cartEmptyEl);
    sendWhatsappBtn.disabled = true;
    sendWhatsappBtn.classList.remove("has-items");
  } else {
    sendWhatsappBtn.disabled = false;
    sendWhatsappBtn.classList.add("has-items");
    cartItemsEl.innerHTML = carrito.map((item, i) => `
      <div class="cart-item" style="animation-delay:${i * 0.05}s">
        <div class="cart-item-image">
          <img src="${item.imagen}" alt="${item.nombre}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.nombre}</div>
          <div class="cart-item-variant">${[item.color, item.talla].filter(Boolean).join(" · ")}</div>
          <div class="cart-item-price">${money(item.precio)} c/u</div>
        </div>
        <div class="qty-controls">
          <button data-action="minus" data-clave="${item.clave}" aria-label="Quitar uno">−</button>
          <span>${item.cantidad}</span>
          <button data-action="plus" data-clave="${item.clave}" aria-label="Agregar uno">+</button>
        </div>
      </div>
    `).join("");

    cartItemsEl.querySelectorAll("button[data-action]").forEach(btn => {
      btn.addEventListener("click", () => {
        const clave = btn.dataset.clave;
        const delta = btn.dataset.action === "plus" ? 1 : -1;
        changeQty(clave, delta);
      });
    });
  }

  const total = carrito.reduce((sum, i) => sum + i.precio * i.cantidad, 0);
  animateTotal(total);
}

function openCart() {
  cartPanel.classList.add("active");
  cartOverlay.classList.add("active");
}
function closeCartPanel() {
  cartPanel.classList.remove("active");
  cartOverlay.classList.remove("active");
}

cartBtn.addEventListener("click", openCart);
ctaCartBtn.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartPanel);
cartOverlay.addEventListener("click", closeCartPanel);

// Arma el mensaje de WhatsApp con: Producto / Precio / Talla / Tono / Cantidad
// por cada línea del carrito.
//
// CORRECCIÓN IMPORTANTE (esto es lo que hacía que el pedido llegara
// incompleto o cortado a WhatsApp): antes el mensaje se armaba pegando
// texto directo en la URL, con saltos de línea escritos a mano como
// "%0A" y, cuando había más de un producto, un símbolo "#" suelto
// (ej. "#2"). El carácter "#" tiene un significado especial dentro de
// una URL: marca el inicio de un "fragmento", así que el navegador
// cortaba ahí todo lo que seguía. Resultado: si tu carrito tenía 2 o
// más productos, a WhatsApp solo llegaba el primero (o ni eso).
// Ahora el mensaje se arma como texto normal, con saltos de línea
// reales, y se codifica completo con encodeURIComponent antes de
// pegarlo en la URL — así llegan bien los acentos, "#", "&", "%",
// nombres de producto largos, etc.
sendWhatsappBtn.addEventListener("click", () => {
  if (carrito.length === 0) return;

  const lineas = ["Hola, quiero realizar un pedido.", ""];

  carrito.forEach((item, i) => {
    if (carrito.length > 1) lineas.push(`Producto ${i + 1} de ${carrito.length}`);
    lineas.push(`Producto: ${item.nombre}`);
    lineas.push(`Precio: ${money(item.precio)}`);
    if (item.talla) lineas.push(`Talla: ${item.talla}`);
    if (item.color) lineas.push(`Tono: ${item.color}`);
    lineas.push(`Cantidad: ${item.cantidad}`);
    lineas.push(`Subtotal: ${money(item.precio * item.cantidad)}`);
    lineas.push("");
  });

  const total = carrito.reduce((sum, i) => sum + i.precio * i.cantidad, 0);
  lineas.push(`Total: ${money(total)}`);

  const mensaje = lineas.join("\n");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank", "noopener");
});

/* ===== Menú móvil ===== */
menuBtn.addEventListener("click", () => {
  const abierto = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", abierto);
  menuBtn.setAttribute("aria-expanded", abierto ? "true" : "false");
});
navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

/* ===== Enlaces de WhatsApp ===== */
footerWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}`;
footerWhatsapp.target = "_blank";

const floatWhatsapp = document.getElementById("floatWhatsapp");
floatWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}`;

const backToTopBtn = document.getElementById("backToTop");
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
});

/* ===== Año dinámico ===== */
yearEl.textContent = new Date().getFullYear();

/* ===== Sombra del header + barra de progreso ===== */
const siteHeader = document.getElementById("siteHeader");
const scrollProgress = document.getElementById("scrollProgress");
const progressSegments = scrollProgress.querySelectorAll("span");
const heroMark = document.getElementById("heroMark");
const esMovil = window.matchMedia("(max-width: 760px)").matches;

let scrollTicking = false;
function actualizarEnScroll() {
  siteHeader.classList.toggle("scrolled", window.scrollY > 8);
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;

  const porSegmento = 1 / progressSegments.length;
  progressSegments.forEach((seg, i) => {
    const inicioSeg = i * porSegmento;
    const local = Math.min(Math.max((progress - inicioSeg) / porSegmento, 0), 1);
    seg.style.transform = `scaleX(${local})`;
  });

  if (heroMark && !prefersReducedMotion && !esMovil) {
    heroMark.style.transform = `translateY(${window.scrollY * 0.18}px)`;
  }

  floatWhatsapp.classList.toggle("visible", window.scrollY > window.innerHeight * 0.5);
  backToTopBtn.classList.toggle("visible", window.scrollY > window.innerHeight * 0.5);
  scrollTicking = false;
}

const onScroll = () => {
  if (!scrollTicking) {
    requestAnimationFrame(actualizarEnScroll);
    scrollTicking = true;
  }
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ===== Scroll reveal ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".trust-item").forEach((el, i) => {
  el.classList.add("reveal");
  el.style.transitionDelay = `${i * 0.1}s`;
});

document.querySelectorAll(".reveal, [data-reveal], .bar-divider, .headline-mask").forEach(el => observer.observe(el));

document.querySelectorAll("[data-reveal]").forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.09}s`;
});

/* ===== Halo de cursor + paralaje del hero (solo desktop con mouse) ===== */
if (!prefersReducedMotion && window.matchMedia("(hover: hover)").matches && !esMovil) {
  const cursorGlow = document.getElementById("cursorGlow");
  const pauseMark = document.getElementById("pauseMark");
  let glowActivo = false;

  window.addEventListener("mousemove", (e) => {
    cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    if (!glowActivo) {
      cursorGlow.classList.add("active");
      glowActivo = true;
    }

    const hero = document.querySelector(".hero");
    const rect = hero.getBoundingClientRect();
    if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      pauseMark.style.transform = `rotateY(${relX * 14}deg) rotateX(${relY * -10}deg)`;
    }
  });

  document.addEventListener("mouseleave", () => {
    cursorGlow.classList.remove("active");
    glowActivo = false;
  });
}

renderProducts();
renderCart();