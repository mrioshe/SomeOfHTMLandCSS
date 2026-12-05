// Componente: tarjeta de una película.

export function crearTarjetaPelicula(pelicula, alEditar, alEliminar) {
  const tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta");

  const imagen = document.createElement("img");
  imagen.src = pelicula.image_url;
  imagen.alt = pelicula.title;

  const info = document.createElement("div");
  info.classList.add("tarjeta-info");

  const titulo = document.createElement("h3");
  titulo.textContent = `${pelicula.title} (${pelicula.year})`;

  const descripcion = document.createElement("p");
  descripcion.classList.add("tarjeta-descripcion");
  descripcion.textContent = pelicula.description;

  // Géneros como etiquetas pequeñas (badges)
  const generos = document.createElement("div");
  generos.classList.add("tarjeta-generos");

  pelicula.genre.forEach((genero) => {
    const badge = document.createElement("span");
    badge.classList.add("badge");
    badge.textContent = genero;
    generos.appendChild(badge);
  });

  const estrellas = document.createElement("p");
  estrellas.classList.add("tarjeta-estrellas");
  estrellas.textContent = `⭐ ${pelicula.stars}`;

  const acciones = document.createElement("div");
  acciones.classList.add("tarjeta-acciones");

  const botonEditar = document.createElement("button");
  botonEditar.classList.add("btn-editar");
  botonEditar.textContent = "Editar";
  botonEditar.addEventListener("click", () => alEditar(pelicula));

  const botonEliminar = document.createElement("button");
  botonEliminar.classList.add("btn-eliminar");
  botonEliminar.textContent = "Eliminar";
  botonEliminar.addEventListener("click", () => alEliminar(pelicula));

  acciones.append(botonEditar, botonEliminar);

  info.append(titulo, generos, estrellas, descripcion, acciones);
  tarjeta.append(imagen, info);

  return tarjeta;
}
