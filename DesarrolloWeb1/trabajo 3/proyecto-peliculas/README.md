Movies Explorer

Proyecto de consumo de la API de películas (https://devsapihub.com/api-movies) usando JavaScript vanilla , siguiendo la misma estructura de carpetas del módulo de clase.

```
proyecto-peliculas/
│
├── index.html
├── css/
│   └── estilos.css
└── js/
    ├── principal.js               -> punto de entrada, coordina todo
    ├── servicios/
    │   └── api.js                  -> todas las peticiones fetch a la API
    ├── componentes/
    │   ├── barraNavegacion.js      -> barra superior
    │   ├── tarjeta.js              -> tarjeta de una película
    │   └── modal.js                -> formulario de crear/editar
    └── vistas/
        └── inicio.js                -> dibuja la lista de películas en el DOM
```

Importante: cómo ejecutarlo

Como usamos import/export (módulos de JavaScript)


1 Instalar la extensión "Live Server" en Visual Studio Code.
2 Clic derecho sobre `index.html` → "Open with Live Server".


Funcionalidades

 Listar todas las películas (GET /api-movies)
 Filtrar por género (GET /api-movies/genre/:genre)
 Filtrar por año (GET /api-movies/year/:year)
 Crear película (POST /api-movies/movie)
 Editar película (PUT /api-movies/movie/:id)
 Eliminar película (DELETE /api-movies/movie/:id)

Nota sobre las imágenes

No necesitas subir imágenes : la API ya trae el campo image_url para las películas existentes. Si creas una película nueva, simplemente pega cualquier URL de imagen (de internet) en el campo "URL de la imagen" del formulario.
