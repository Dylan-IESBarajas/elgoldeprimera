# ElGolDePrimera

Proyecto web multi-página con **Vite** y **Tailwind CSS** para la Fase II del módulo de SEO (1.º DAM), centrado en el nicho del **fútbol** (actualidad de La Liga, estadísticas y datos, y consejos/análisis para Fantasy).

## Integrantes del equipo
- Dylan
- Pablo
- David

## Arquitectura y árbol de carpetas
- `/` (`index.html`): Portada de ElGolDePrimera.
- `/la-liga/` (`la-liga/index.html`): Actualidad y competición de La Liga.
- `/calendario/jornadas/` (`calendario/jornadas/index.html`): Calendario y jornadas.
- `/actualidad/lesiones/` (`actualidad/lesiones/index.html`): Parte de lesiones.
- `/noticias/arbitraje/` (`noticias/arbitraje/index.html`): Noticias y análisis arbitral.
- `/resultados/` (`resultados/index.html`): Resultados de partidos.
- `/clasificacion/` (`clasificacion/index.html`): Clasificación.
- `/camisetas/` (`camisetas/index.html`): Camisetas y equipaciones.
- `/estadisticas/goleadores/equipos/` (`estadisticas/goleadores/equipos/index.html`): Equipos más goleadores.
- `/estadisticas/goles-contra/` (`estadisticas/goles-contra/index.html`): Goles en contra.
- `/estadisticas/asistencia-estadios/` (`estadisticas/asistencia-estadios/index.html`): Asistencia en estadios.
- `/estadisticas/goles/` (`estadisticas/goles/index.html`): Estadísticas de goles.
- `/estadisticas/tarjetas/` (`estadisticas/tarjetas/index.html`): Tarjetas.
- `/fantasy/consejos-jugadas/` (`fantasy/consejos-jugadas/index.html`): Consejos y jugadas Fantasy.
- `/premios/mvp-jornada/` (`premios/mvp-jornada/index.html`): MVP de la jornada.
- `/fantasy/team-ideal/` (`fantasy/team-ideal/index.html`): Team ideal Fantasy.
- `/premios/mejor-entrenador/` (`premios/mejor-entrenador/index.html`): Mejor entrenador.
- `/selecciones/nacional/` (`selecciones/nacional/index.html`): Selección nacional.
- `public/sitemap.xml`: Mapa del sitio (`/sitemap.xml`).
- `public/img/`: Imágenes del sitio.
- `src/style.css`: Entrada de Tailwind CSS (`@import "tailwindcss";`).
- `vite.config.js`: Configuración de Vite, `@tailwindcss/vite` y entradas multi-página.

## Reparto de páginas por integrante
- **Dylan** Categoría 1 - Actualidad
- **Pablo** Categoría 2 - Estadísticas
- **David** Categoria 3 - Fantasy

## Uso en local
- Desarrollo: `npm run dev`
- Compilar para producción: `npm run build`
- Vista previa de la compilación: `npm run preview`