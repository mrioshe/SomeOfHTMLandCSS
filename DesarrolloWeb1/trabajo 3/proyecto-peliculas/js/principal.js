// Archivo principal: aquí se inicializa toda la aplicación.

import {
  obtenerPeliculas,
  obtenerPorGenero,
  obtenerPorAnio,
  crearPelicula,
  actualizarPelicula,
  eliminarPelicula,
} from "./servicios/api.js";

import { mostrarPeliculas } from "./vistas/inicio.js";
import { crearBarraNavegacion } from "./componentes/barraNavegacion.js";
import { crearModal } from "./componentes/modal.js";

// Cargar y mostrar todas las películas
async function cargarTodasLasPeliculas() {
  const peliculas = await obtenerPeliculas();
  mostrarPeliculas(peliculas, abrirModalEditar, manejarEliminar);
}

// Editar una película
function abrirModalEditar(pelicula) {
  const modal = crearModal(async (datosActualizados) => {
    await actualizarPelicula(pelicula.id, datosActualizados);
    cargarTodasLasPeliculas();
  }, pelicula);

  document.getElementById("modal").appendChild(modal);
}

// Eliminar una película
async function manejarEliminar(pelicula) {
  const confirmar = confirm(`¿Eliminar "${pelicula.title}"?`);
  if (!confirmar) return;

  await eliminarPelicula(pelicula.id);
  cargarTodasLasPeliculas();
}

// Agregar una película nueva
function abrirModalCrear() {
  const modal = crearModal(async (nuevaPelicula) => {
    await crearPelicula(nuevaPelicula);
    cargarTodasLasPeliculas();
  });

  document.getElementById("modal").appendChild(modal);
}

// Filtro por género
async function manejarFiltroGenero() {
  const genero = document.getElementById("inputGenero").value.trim();
  if (!genero) return;

  const peliculas = await obtenerPorGenero(genero);
  mostrarPeliculas(peliculas, abrirModalEditar, manejarEliminar);
}

// Filtro por año
async function manejarFiltroAnio() {
  const anio = document.getElementById("inputAnio").value.trim();
  if (!anio) return;

  const peliculas = await obtenerPorAnio(anio);
  mostrarPeliculas(peliculas, abrirModalEditar, manejarEliminar);
}

// Inicio de la aplicación
function iniciarAplicacion() {
  const barra = crearBarraNavegacion(abrirModalCrear);
  document.getElementById("barraNavegacion").appendChild(barra);

  document
    .getElementById("btnBuscarGenero")
    .addEventListener("click", manejarFiltroGenero);

  document
    .getElementById("btnBuscarAnio")
    .addEventListener("click", manejarFiltroAnio);

  document
    .getElementById("btnMostrarTodas")
    .addEventListener("click", cargarTodasLasPeliculas);

  cargarTodasLasPeliculas();
}

iniciarAplicacion();
