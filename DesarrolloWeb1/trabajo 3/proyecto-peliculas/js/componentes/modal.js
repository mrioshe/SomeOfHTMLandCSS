// Componente: modal con el formulario de crear/editar.
// Si "peliculaExistente" viene vacío, el formulario nace vacío (modo crear).

export function crearModal(alGuardar, peliculaExistente = null) {
  const esEdicion = peliculaExistente !== null;

  const fondo = document.createElement("div");
  fondo.classList.add("modal-fondo");

  const caja = document.createElement("div");
  caja.classList.add("modal-caja");

  const titulo = document.createElement("h2");
  titulo.textContent = esEdicion ? "Editar película" : "Nueva película";

  const campoTitulo = crearCampo("Título", "text", peliculaExistente?.title);
  const campoDescripcion = crearCampo("Descripción", "text", peliculaExistente?.description);
  const campoAnio = crearCampo("Año", "number", peliculaExistente?.year);
  const campoImagen = crearCampo("URL de la imagen", "text", peliculaExistente?.image_url);
  const campoGeneros = crearCampo(
    "Géneros (separados por coma)",
    "text",
    peliculaExistente?.genre?.join(", ")
  );
  const campoEstrellas = crearCampo("Calificación (0 a 5)", "number", peliculaExistente?.stars);

  const botones = document.createElement("div");
  botones.classList.add("modal-botones");

  const botonGuardar = document.createElement("button");
  botonGuardar.classList.add("btn-guardar");
  botonGuardar.textContent = "Guardar";

  const botonCancelar = document.createElement("button");
  botonCancelar.classList.add("btn-cancelar");
  botonCancelar.textContent = "Cancelar";
  botonCancelar.addEventListener("click", () => fondo.remove());

  botonGuardar.addEventListener("click", () => {
    const nuevaPelicula = {
      title: campoTitulo.input.value,
      description: campoDescripcion.input.value,
      year: Number(campoAnio.input.value),
      image_url: campoImagen.input.value,
      genre: campoGeneros.input.value.split(",").map((g) => g.trim()),
      stars: Number(campoEstrellas.input.value),
    };

    alGuardar(nuevaPelicula);
    fondo.remove();
  });

  botones.append(botonGuardar, botonCancelar);

  caja.append(
    titulo,
    campoTitulo.grupo,
    campoDescripcion.grupo,
    campoAnio.grupo,
    campoImagen.grupo,
    campoGeneros.grupo,
    campoEstrellas.grupo,
    botones
  );

  fondo.appendChild(caja);

  return fondo;
}

// Crea una etiqueta + un input juntos, listos para insertar
function crearCampo(etiquetaTexto, tipo, valorInicial = "") {
  const grupo = document.createElement("div");

  const etiqueta = document.createElement("label");
  etiqueta.textContent = etiquetaTexto;

  const input = document.createElement("input");
  input.type = tipo;
  input.value = valorInicial ?? "";

  grupo.append(etiqueta, input);

  return { grupo, input };
}
