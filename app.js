/* =========================================================
   1. CATÁLOGO DE TRABAJOS (SOLO TÚ LO EDITAS AQUÍ)
   ---------------------------------------------------------
   Crea una carpeta "medios" dentro de tu proyecto y pon ahí
   las fotos o clips de tu papá. Luego agrega un objeto aquí:

   {
     id: 1,
     titulo: "Sesión en jardín",
     categoria: "xv", // "bodas" | "xv" | "bautizos" | "presentaciones"
     tipoMedio: "imagen", // "imagen" o "video"
     ruta: "medios/xv-sesion-1.jpg"
   }
   ========================================================= */
const TRABAJOS_ESTUDIO = [
  // Ejemplo de video/clip (déjalo comentado hasta que tengas tu archivo):
  // {
  //   id: 1,
  //   titulo: "Resumen de ceremonia",
  //   categoria: "bodas",
  //   tipoMedio: "video",
  //   ruta: "medios/boda-resumen.mp4"
  // }
];

const NOMBRES_CATEGORIA = {
  todos: "Todos",
  bodas: "Bodas",
  xv: "XV Años",
  bautizos: "Bautizos",
  presentaciones: "Presentaciones"
};

let categoriaActual = "todos";

const pestanas = document.querySelectorAll(".pestana");
const galeria = document.getElementById("galeria");

/* =========================================================
   2. DIBUJAR LA GALERÍA SEGÚN LA PESTAÑA ACTIVA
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

  filtrados.forEach((trabajo) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-trabajo";
    tarjeta.dataset.categoria = trabajo.categoria;

    let medioElemento;
    if (trabajo.tipoMedio === "video") {
      medioElemento = document.createElement("video");
      medioElemento.src = trabajo.ruta;
      medioElemento.muted = true;
      medioElemento.loop = true;
      medioElemento.playsInline = true;
      tarjeta.addEventListener("mouseenter", () => medioElemento.play().catch(() => {}));
      tarjeta.addEventListener("mouseleave", () => medioElemento.pause());
    } else {
      medioElemento = document.createElement("img");
      medioElemento.src = trabajo.ruta;
      medioElemento.alt = trabajo.titulo;
    }

    const info = document.createElement("div");
    info.className = "info-tarjeta";

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = NOMBRES_CATEGORIA[trabajo.categoria] || trabajo.categoria;

    const titulo = document.createElement("h3");
    titulo.textContent = trabajo.titulo;

    info.appendChild(etiqueta);
    info.appendChild(titulo);
    tarjeta.appendChild(medioElemento);
    tarjeta.appendChild(info);

    tarjeta.addEventListener("click", () => abrirVisor(trabajo));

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
   4. VISOR EN GRANDE (LIGHTBOX) PARA FOTOS Y CLIPS
   ========================================================= */
const visorModal = document.createElement("div");
visorModal.className = "modal-overlay";
visorModal.innerHTML = `
  <div class="visor-caja">
    <button type="button" class="cerrar-modal visor-cerrar" id="cerrar-visor" aria-label="Cerrar visor">✕</button>
    <div id="visor-contenido"></div>
    <p id="visor-pie" class="visor-pie"></p>
  </div>
`;
document.body.appendChild(visorModal);

const visorContenido = document.getElementById("visor-contenido");
const visorPie = document.getElementById("visor-pie");
const cerrarVisor = document.getElementById("cerrar-visor");

function abrirVisor(trabajo) {
  visorContenido.innerHTML = "";

  if (trabajo.tipoMedio === "video") {
    const video = document.createElement("video");
    video.src = trabajo.ruta;
    video.controls = true;
    video.autoplay = true;
    visorContenido.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = trabajo.ruta;
    img.alt = trabajo.titulo;
    visorContenido.appendChild(img);
  }

  visorPie.textContent = `${NOMBRES_CATEGORIA[trabajo.categoria]} — ${trabajo.titulo}`;
  visorModal.classList.add("abierto");
}

function ocultarVisor() {
  visorModal.classList.remove("abierto");
  visorContenido.innerHTML = "";
}

cerrarVisor.addEventListener("click", ocultarVisor);
visorModal.addEventListener("click", (e) => {
  if (e.target === visorModal) ocultarVisor();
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