// Servicio: aquí están todas las peticiones fetch a la API.

const URL_BASE = "https://devsapihub.com/api-movies";

// Obtener todas las películas
export async function obtenerPeliculas() {
  try {
    const respuesta = await fetch(URL_BASE);
    const datos = await respuesta.json();
    return datos;
  } catch (error) {
    console.error("Error al obtener las películas:", error);
    return [];
  }
}

// Obtener películas por género
export async function obtenerPorGenero(genero) {
  try {
    const respuesta = await fetch(`${URL_BASE}/genre/${genero}`);
    if (!respuesta.ok) return [];

    const datos = await respuesta.json();
    return datos;
  } catch (error) {
    console.error("Error al filtrar por género:", error);
    return [];
  }
}

// Obtener películas por año
export async function obtenerPorAnio(anio) {
  try {
    const respuesta = await fetch(`${URL_BASE}/year/${anio}`);
    if (!respuesta.ok) return [];

    const datos = await respuesta.json();
    return datos;
  } catch (error) {
    console.error("Error al filtrar por año:", error);
    return [];
  }
}

// Crear una película nueva
export async function crearPelicula(pelicula) {
  try {
    const respuesta = await fetch(`${URL_BASE}/movie`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pelicula),
    });

    const datos = await respuesta.json();
    return datos;
  } catch (error) {
    console.error("Error al crear la película:", error);
    return null;
  }
}

// Actualizar una película existente
export async function actualizarPelicula(id, pelicula) {
  try {
    const respuesta = await fetch(`${URL_BASE}/movie/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pelicula),
    });

    const datos = await respuesta.json();
    return datos;
  } catch (error) {
    console.error("Error al actualizar la película:", error);
    return null;
  }
}

// Eliminar una película
export async function eliminarPelicula(id) {
  try {
    await fetch(`${URL_BASE}/movie/${id}`, { method: "DELETE" });
    return true;
  } catch (error) {
    console.error("Error al eliminar la película:", error);
    return false;
  }
}
