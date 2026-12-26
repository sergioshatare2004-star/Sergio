# Sergio Shatare — Portfolio

HTML, CSS y JavaScript puros, con Swiper.js (sliders) y Font Awesome (iconos) desde CDN.
Todo el contenido sale de los archivos JSON de `data/`.

## Cómo verlo

El sitio lee los JSON con `fetch`, así que no funciona con doble clic en el HTML.
Ábrelo con un servidor local (por ejemplo la extensión **Live Server** de VS Code, abriendo `index.html`)
o súbelo a tu hosting.

## Estructura

```
portfolio/
├── index.html              Inicio (hero + slider de proyectos destacados)
├── pages/
│   ├── projects.html       Lista de proyectos con filtros
│   ├── project.html        Detalle de un proyecto (?id=...)
│   ├── about.html
│   ├── skills.html
│   └── experience.html
├── css/
│   ├── base.css            Colores, tipografía, reset
│   ├── layout.css          Header, navegación, footer
│   ├── components.css      Botones, tags, slider, lista de proyectos, lightbox, cursor
│   ├── pages.css           Estilos propios de cada página
│   └── motion.css          Animaciones y transiciones
├── js/
│   ├── main.js             Punto de entrada
│   ├── lib/                dom.js, paths.js, data.js (utilidades)
│   ├── components/         layout, slider, lightbox, motion, cursor, ui
│   └── pages/              un archivo por página (home, projects, project, ...)
├── data/
│   ├── profile.json        Tus datos, enlaces y contacto
│   ├── skills.json         Habilidades por grupo
│   ├── experience.json     Trabajo y estudios
│   ├── agencies.json       Datos de agencias (Capital Studio)
│   └── projects.json       Todos los proyectos
└── assets/
    ├── icons/favicon.svg
    └── img/projects/<id>/  cover.png + 01.jpg, 02.jpg, ...
```

## Tareas comunes

**Agregar un proyecto**
1. Crea la carpeta `assets/img/projects/<id>/` con `cover.png` y las imágenes `01.jpg`, `02.jpg`...
2. Copia un bloque de `data/projects.json` y cambia sus datos. `"featured": true` lo muestra en el slider del inicio.
3. En `gallery`, agrega `{ "src": "...", "caption": "..." }`. Con `"wide": true` la imagen ocupa todo el ancho.
4. Para que aparezca en tu experiencia, agrega su `id` en `projects` dentro de `data/experience.json`.

**Agregar tu CV**
Guarda el PDF en `assets/docs/cv.pdf` y escribe `"cv": "assets/docs/cv.pdf"` en `data/profile.json`.
El botón de descarga aparece solo.

**Cambiar colores**
Las variables están al inicio de `css/base.css` (`--bg`, `--fg`, `--mute`, `--line`).

**Quitar el cursor personalizado**
Borra la línea `initCursor();` en `js/main.js`.

## Rutas

Las rutas de imágenes en los JSON son siempre relativas a la raíz del sitio (`assets/...`).
`js/lib/paths.js` se encarga de ajustarlas según la página.
