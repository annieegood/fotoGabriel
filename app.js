/* =========================================================
   1. CATÁLOGO DE ÁLBUMES / EVENTOS
   ---------------------------------------------------------
   Cada objeto representa un evento (ej. "Sofía & Mateo")
   con su foto o clip de portada y todos los archivos de esa
   sesión organizados en el mosaico creativo al abrirlo.
   ========================================================= */
const TRABAJOS_ESTUDIO = [
  {
    id: 1,
    titulo: "Nombre & Nombre", // Cambia aquí por los nombres de los novios
    subtitulo: "Guanajuato · Sesión & Ceremonia",
    categoria: "bodas", // "bodas" | "xv" | "bautizos" | "presentaciones"
    portada: "medios/bodas/boda1/b2.jpg",
    medios: [
      { tipo: "imagen", ruta: "medios/bodas/boda1/b1.jpg", pie: "Ceremonia" },
      { tipo: "imagen", ruta: "medios/bodas/boda1/b2.jpg", pie: "Detalles" },
      { tipo: "imagen", ruta: "medios/bodas/boda1/b3.jpg", pie: "Sesión" },
      { tipo: "imagen", ruta: "medios/bodas/boda1/b4.jpg", pie: "Retrato" },
      { tipo: "imagen", ruta: "medios/bodas/boda1/b5.jpg", pie: "Sesión" },
      { tipo: "imagen", ruta: "medios/bodas/boda1/b6.jpg", pie: "Celebración" },
      { tipo: "imagen", ruta: "medios/bodas/boda1/b7.jpg", pie: "Cierre" }
    ]
  },

  {
    id: 2,
    titulo: "Mis XV Sofi", // Cambia aquí por los nombres de los novios
    subtitulo: "Huehuetoca · Sesión & Celebración",
    categoria: "xv", // "bodas" | "xv" | "bautizos" | "presentaciones"
    portada: "medios/xv/xv1/x1.jpg",
    medios: [
      { tipo: "imagen", ruta: "medios/xv/xv1/x1.jpg", pie: "Sofi" },
      { tipo: "imagen", ruta: "medios/xv/xv1/x2.jpg", pie: "Sesión" },
      { tipo: "imagen", ruta: "medios/xv/xv1/x3.jpg", pie: "Chambelanes" },
      { tipo: "imagen", ruta: "medios/xv/xv1/x4.jpg", pie: "Celebración" },
      { tipo: "imagen", ruta: "medios/xv/xv1/x5.jpg", pie: "Vals" },
      { tipo: "imagen", ruta: "medios/xv/xv1/x6.jpg", pie: "Vals" },
      { tipo: "imagen", ruta: "medios/xv/xv1/x7.jpg", pie: "Vals" },
      { tipo: "imagen", ruta: "medios/xv/xv1/x8.jpg", pie: "Vals" },
      { tipo: "imagen", ruta: "medios/xv/xv1/x9.jpg", pie: "Sofi" },
      { tipo: "imagen", ruta: "medios/xv/xv1/x10.jpg", pie: "Baile" },
      { tipo: "imagen", ruta: "medios/xv/xv1/x11.jpg", pie: "Batucada" },
      { tipo: "imagen", ruta: "medios/xv/xv1/x12.jpg", pie: "Batucada" },
    ]
  },

  {
    id: 3,
    titulo: "Mis XV Citalli", // Cambia aquí por los nombres de los novios
    subtitulo: "Coyotepec · Sesión & Celebración",
    categoria: "xv", // "bodas" | "xv" | "bautizos" | "presentaciones"
    portada: "medios/xv/xv2/x4.jpg",
    medios: [
      { tipo: "imagen", ruta: "medios/xv/xv2/x1.jpg", pie: "Citalli" },
      { tipo: "imagen", ruta: "medios/xv/xv2/x2.jpg", pie: "Chambelanes" },
      { tipo: "imagen", ruta: "medios/xv/xv2/x3.jpg", pie: "Chambelanes" },
      { tipo: "imagen", ruta: "medios/xv/xv2/x4.jpg", pie: "Citalli" },
      { tipo: "imagen", ruta: "medios/xv/xv2/x5.jpg", pie: "Vals" },
      { tipo: "imagen", ruta: "medios/xv/xv2/x6.jpg", pie: "Baile" },
      { tipo: "imagen", ruta: "medios/xv/xv2/x7.jpg", pie: "Pastel" },
    ]
  },

  {
    id: 4,
    titulo: "Daniela & Lany", // Cambia aquí por los nombres de los novios
    subtitulo: "Coyotepec · Sesión & Celebración",
    categoria: "bodas", // "bodas" | "xv" | "bautizos" | "presentaciones"
    portada: "medios/bodas/boda2/b8.jpg",
    medios: [
      { tipo: "imagen", ruta: "medios/bodas/boda2/b1.jpg", pie: "Detalles" },
      { tipo: "imagen", ruta: "medios/bodas/boda2/b2.jpg", pie: "Detalles" },
      { tipo: "imagen", ruta: "medios/bodas/boda2/b3.jpg", pie: "Detalles" },
      { tipo: "imagen", ruta: "medios/bodas/boda2/b4.jpg", pie: "Iglesia" },
      { tipo: "imagen", ruta: "medios/bodas/boda2/b5.jpg", pie: "Ceremonia" },
      { tipo: "imagen", ruta: "medios/bodas/boda2/b6.jpg", pie: "Ceremonia" },
      { tipo: "imagen", ruta: "medios/bodas/boda2/b7.jpg", pie: "Sesión" },
      { tipo: "imagen", ruta: "medios/bodas/boda2/b8.jpg", pie: "Sesión" },
      { tipo: "imagen", ruta: "medios/bodas/boda2/b9.jpg", pie: "Sesión" },
      { tipo: "imagen", ruta: "medios/bodas/boda2/b10.jpg", pie: "Vals" },
      { tipo: "imagen", ruta: "medios/bodas/boda2/b11.jpg", pie: "Pastel" },
      { tipo: "imagen", ruta: "medios/bodas/boda2/b12.jpg", pie: "Celebración" }
    ]
  },

];

const NOMBRES_CATEGORIA = {
  todos: "Todos",
  bodas: "Bodas",
  xv: "XV Años",
  bautizos: "Bautizos",
  presentaciones: "Presentaciones",
  videoclips: "Video Clips"
};

let categoriaActual = "todos";
let albumAbierto = null;
let indiceFotoActual = null;

const pestanas = document.querySelectorAll(".pestana");
const galeria = document.getElementById("galeria");

/* =========================================================
   2. DIBUJAR TARJETAS DE ÁLBUMES SEGÚN LA PESTAÑA ACTIVA
   ========================================================= */
function renderizarGaleria() {
  galeria.innerHTML = "";

  const filtrados =
    categoriaActual === "todos"
      ? TRABAJOS_ESTUDIO
      : TRABAJOS_ESTUDIO.filter((item) => item.categoria === categoriaActual);

  if (filtrados.length === 0) {
    const aviso = document.createElement("p");
    aviso.className = "mensaje-vacio";
    aviso.textContent =
      categoriaActual === "todos"
        ? "Próximamente agregaremos fotos y clips de nuestros eventos."
        : `Próximamente agregaremos trabajos en ${NOMBRES_CATEGORIA[categoriaActual]}.`;
    galeria.appendChild(aviso);
    return;
  }

  filtrados.forEach((album) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-trabajo tarjeta-album";
    tarjeta.dataset.categoria = album.categoria;

    let medioPortada;
    if (album.portada.toLowerCase().endsWith(".mp4")) {
      medioPortada = document.createElement("video");
      medioPortada.src = album.portada;
      medioPortada.muted = true;
      medioPortada.loop = true;
      medioPortada.playsInline = true;
      tarjeta.addEventListener("mouseenter", () => medioPortada.play().catch(() => {}));
      tarjeta.addEventListener("mouseleave", () => medioPortada.pause());
    } else {
      medioPortada = document.createElement("img");
      medioPortada.src = album.portada;
      medioPortada.alt = album.titulo;
    }

    const info = document.createElement("div");
    info.className = "info-tarjeta";

    const filaSuperior = document.createElement("div");
    filaSuperior.className = "fila-etiqueta-album";

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = NOMBRES_CATEGORIA[album.categoria] || album.categoria;

    const contador = document.createElement("span");
    contador.className = "contador-fotos";
    const totalArchivos = album.medios.length;
    const textoContador =
      album.categoria === "videoclips"
        ? `${totalArchivos} ${totalArchivos === 1 ? "clip" : "clips"}`
        : `${totalArchivos} ${totalArchivos === 1 ? "foto" : "fotos"}`;
    contador.textContent = textoContador;

    filaSuperior.appendChild(etiqueta);
    filaSuperior.appendChild(contador);

    const titulo = document.createElement("h3");
    titulo.textContent = album.titulo;

    const sub = document.createElement("p");
    sub.className = "subtitulo-album";
    sub.textContent = album.subtitulo || "Ver galería completa →";

    info.appendChild(filaSuperior);
    info.appendChild(titulo);
    info.appendChild(sub);

    tarjeta.appendChild(medioPortada);
    tarjeta.appendChild(info);

    tarjeta.addEventListener("click", () => abrirAlbumEditorial(album));

    galeria.appendChild(tarjeta);
  });
}

/* =========================================================
   3. CAMBIO DE PESTAÑAS
   ========================================================= */
pestanas.forEach((pestana) => {
  pestana.addEventListener("click", () => {
    pestanas.forEach((p) => p.classList.remove("activa"));
    pestana.classList.add("activa");

    categoriaActual = pestana.dataset.categoria;
    renderizarGaleria();
  });
});

/* =========================================================
   4. VISOR EDITORIAL CREATIVO PARA ÁLBUMES Y FOTO INDIVIDUAL
   ========================================================= */
const visorModal = document.createElement("div");
visorModal.className = "modal-overlay";
visorModal.innerHTML = `
  <div class="visor-album-caja">
    <div class="visor-album-header">
      <div>
        <span id="visor-album-categoria" class="etiqueta"></span>
        <h3 id="visor-album-titulo" class="visor-album-titulo"></h3>
        <p id="visor-album-subtitulo" class="visor-album-subtitulo"></p>
      </div>
      <div class="visor-album-acciones">
        <button type="button" id="btn-volver-mosaico" class="btn-volver-mosaico" style="display: none;">← Volver al álbum</button>
        <button type="button" class="cerrar-modal visor-cerrar-album" id="cerrar-visor" aria-label="Cerrar visor">✕</button>
      </div>
    </div>
    <div id="visor-contenido"></div>
  </div>
`;
document.body.appendChild(visorModal);

const visorContenido = document.getElementById("visor-contenido");
const visorAlbumCategoria = document.getElementById("visor-album-categoria");
const visorAlbumTitulo = document.getElementById("visor-album-titulo");
const visorAlbumSubtitulo = document.getElementById("visor-album-subtitulo");
const btnVolverMosaico = document.getElementById("btn-volver-mosaico");
const cerrarVisor = document.getElementById("cerrar-visor");

function abrirAlbumEditorial(album) {
  albumAbierto = album;
  indiceFotoActual = null;
  visorAlbumCategoria.textContent = NOMBRES_CATEGORIA[album.categoria] || album.categoria;
  visorAlbumTitulo.textContent = album.titulo;
  visorAlbumSubtitulo.textContent = album.subtitulo || "";
  btnVolverMosaico.style.display = "none";

  visorContenido.innerHTML = "";
  const mosaico = document.createElement("div");
  mosaico.className = "mosaico-editorial";

  album.medios.forEach((item, indice) => {
    const pieza = document.createElement("figure");
    pieza.className = `pieza-mosaico pieza-${indice + 1}`;

    if (item.tipo === "video") {
      const video = document.createElement("video");
      video.src = item.ruta;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      pieza.addEventListener("mouseenter", () => video.play().catch(() => {}));
      pieza.addEventListener("mouseleave", () => video.pause());
      pieza.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = item.ruta;
      img.alt = `${album.titulo} — ${item.pie || indice + 1}`;
      img.loading = "lazy";
      pieza.appendChild(img);
    }

    if (item.pie) {
      const leyenda = document.createElement("figcaption");
      leyenda.textContent = item.pie;
      pieza.appendChild(leyenda);
    }

    pieza.addEventListener("click", () => abrirFotoIndividual(album, indice));
    mosaico.appendChild(pieza);
  });

  visorContenido.appendChild(mosaico);
  visorModal.classList.add("abierto");
  document.body.style.overflow = "hidden";
}

function abrirFotoIndividual(album, indice) {
  if (!album || !album.medios.length) return;

  const total = album.medios.length;
  indiceFotoActual = (indice + total) % total;
  const item = album.medios[indiceFotoActual];

  btnVolverMosaico.style.display = "inline-flex";
  visorContenido.innerHTML = "";

  const vistaDetalle = document.createElement("div");
  vistaDetalle.className = "vista-detalle-foto";

  const marcoNavegacion = document.createElement("div");
  marcoNavegacion.className = "marco-foto-navegacion";

  const btnAnterior = document.createElement("button");
  btnAnterior.type = "button";
  btnAnterior.className = "btn-flecha-foto";
  btnAnterior.setAttribute("aria-label", "Anterior");
  btnAnterior.textContent = "←";
  btnAnterior.addEventListener("click", (e) => {
    e.stopPropagation();
    abrirFotoIndividual(album, indiceFotoActual - 1);
  });

  const contenedorMedio = document.createElement("div");
  contenedorMedio.className = "contenedor-medio-detalle";

  if (item.tipo === "video") {
    const video = document.createElement("video");
    video.src = item.ruta;
    video.controls = true;
    video.autoplay = true;
    contenedorMedio.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = item.ruta;
    img.alt = item.pie || album.titulo;
    contenedorMedio.appendChild(img);
  }

  const btnSiguiente = document.createElement("button");
  btnSiguiente.type = "button";
  btnSiguiente.className = "btn-flecha-foto";
  btnSiguiente.setAttribute("aria-label", "Siguiente");
  btnSiguiente.textContent = "→";
  btnSiguiente.addEventListener("click", (e) => {
    e.stopPropagation();
    abrirFotoIndividual(album, indiceFotoActual + 1);
  });

  marcoNavegacion.appendChild(btnAnterior);
  marcoNavegacion.appendChild(contenedorMedio);
  marcoNavegacion.appendChild(btnSiguiente);

  const pie = document.createElement("p");
  pie.className = "pie-detalle-foto";
  pie.textContent = `${indiceFotoActual + 1} / ${total}${item.pie ? " — " + item.pie : ""}`;

  vistaDetalle.appendChild(marcoNavegacion);
  vistaDetalle.appendChild(pie);
  visorContenido.appendChild(vistaDetalle);
}

btnVolverMosaico.addEventListener("click", () => {
  if (albumAbierto) abrirAlbumEditorial(albumAbierto);
});

function ocultarVisor() {
  visorModal.classList.remove("abierto");
  visorContenido.innerHTML = "";
  albumAbierto = null;
  indiceFotoActual = null;
  document.body.style.overflow = "";
}

cerrarVisor.addEventListener("click", ocultarVisor);
visorModal.addEventListener("click", (e) => {
  if (e.target === visorModal) ocultarVisor();
});

document.addEventListener("keydown", (e) => {
  if (!visorModal.classList.contains("abierto")) return;

  if (e.key === "Escape") {
    ocultarVisor();
  } else if (albumAbierto && indiceFotoActual !== null) {
    if (e.key === "ArrowRight") {
      abrirFotoIndividual(albumAbierto, indiceFotoActual + 1);
    } else if (e.key === "ArrowLeft") {
      abrirFotoIndividual(albumAbierto, indiceFotoActual - 1);
    }
  }
});

/* =========================================================
   5. COPIAR CORREO ELECTRÓNICO AL PORTAPAPELES
   ========================================================= */
const btnCopiarCorreo = document.getElementById("btn-copiar-correo");

if (btnCopiarCorreo) {
  btnCopiarCorreo.addEventListener("click", () => {
    navigator.clipboard.writeText("gagamo24@hotmail.com").then(() => {
      const textoOriginal = btnCopiarCorreo.textContent;
      btnCopiarCorreo.textContent = "¡Correo copiado!";
      setTimeout(() => {
        btnCopiarCorreo.textContent = textoOriginal;
      }, 2000);
    });
  });
}

renderizarGaleria();

/* =========================================================
   6. DESVANECIMIENTO DE PANTALLA DE ENTRADA
   ========================================================= */
const pantallaEntrada = document.getElementById("pantalla-entrada");

if (pantallaEntrada) {
  setTimeout(() => {
    pantallaEntrada.classList.add("ocultar");
    setTimeout(() => {
      pantallaEntrada.style.display = "none";
    }, 850);
  }, 2200);
}