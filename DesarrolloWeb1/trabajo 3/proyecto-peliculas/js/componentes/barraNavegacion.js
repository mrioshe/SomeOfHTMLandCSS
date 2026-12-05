// Componente: barra de navegación superior.

export function crearBarraNavegacion(alAgregar) {
  const barra = document.createElement("div");
  barra.classList.add("navbar");

  const titulo = document.createElement("h1");
  titulo.textContent = "🎬 MOVIES EXPLORER";

  const botonAgregar = document.createElement("button");
  botonAgregar.textContent = "+ Agregar película";
  botonAgregar.addEventListener("click", alAgregar);

  barra.append(titulo, botonAgregar);

  return barra;
}
