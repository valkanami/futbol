# FutbolAdmin — Gestor de Equipos de Fútbol

Aplicación web ligera desarrollada con **HTML, CSS y JavaScript puro** para administrar clubes de fútbol, con persistencia en `localStorage` y **8 equipos de ejemplo** precargados.

## Características

- **8 equipos de ejemplo precargados**: Real Madrid CF, FC Barcelona, Manchester City, Liverpool FC, FC Bayern Múnich, Paris Saint-Germain, Club América y CA Boca Juniors.
- **CRUD completo**: crear, editar y eliminar equipos desde modales con validación.
- **Búsqueda y filtros**: búsqueda instantánea por nombre, siglas, estadio, país, DT o figuras; filtros por liga y estado; ordenamiento por puntos, nombre, fundación o tamaño de plantilla.
- **Doble vista**: alterna entre tarjetas y tabla resumen.
- **Escudos dinámicos**: generación visual del escudo usando los colores primario y secundario de cada club.
- **Persistencia local**: los cambios se guardan en `localStorage` e incluye botón para restaurar los 8 equipos iniciales.

## Estructura del proyecto

```text
futbol/
├── index.html   # Estructura principal y modales
├── styles.css   # Estilos responsivos y tema oscuro
├── app.js       # Estado, datos de ejemplo, CRUD y renderizado
├── .gitignore
└── README.md
```

## Uso

Abre `index.html` directamente en cualquier navegador moderno o sírvelo con cualquier servidor estático local.
