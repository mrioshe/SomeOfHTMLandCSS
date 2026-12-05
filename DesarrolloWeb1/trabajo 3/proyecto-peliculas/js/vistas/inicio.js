// Vista: dibuja el arreglo de películas dentro del contenedor del DOM.

import { crearTarjetaPelicula } from "../componentes/tarjeta.js";

export function mostrarPeliculas(peliculas, alEditar, alEliminar) {
  const contenedor = document.getElementById("listaPeliculas");
  contenedor.innerHTML = "";

  if (peliculas.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("mensaje-vacio");
    mensaje.textContent = "No se encontraron películas.";
    contenedor.appendChild(mensaje);
    return;
  }

  peliculas.forEach((pelicula) => {
    const tarjeta = crearTarjetaPelicula(pelicula, alEditar, alEliminar);
    contenedor.appendChild(tarjeta);
  });
}
