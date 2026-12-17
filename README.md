# ElGolDePrimera

Proyecto web multipágina con Vite y Tailwind CSS para la Fase II del módulo de SEO (1.º DAM), centrado en el nicho del fútbol (actualidad, estadísticas y Fantasy).

## Integrantes
- Dylan
- Pablo
- David

## URLs y estructura de la web

Las URLs siguientes coinciden con las carpetas y los archivos `index.html` del proyecto.

| Página | URL |
|---|---|
| Portada | / |
| Actualidad | /actualidad/ |
| La Liga | /actualidad/competicion-y-resultados/la-liga/ |
| Calendario y jornadas | /actualidad/competicion-y-resultados/calendario-y-jornadas/ |
| Clasificación | /actualidad/competicion-y-resultados/clasificacion/ |
| Lesiones | /actualidad/noticias-y-extra/lesiones/ |
| Arbitraje | /actualidad/noticias-y-extra/arbitraje/ |
| Camisetas | /actualidad/noticias-y-extra/camisetas/ |
| Selección nacional | /actualidad/noticias-y-extra/seleccion-nacional/ |
| Estadísticas | /estadisticas/ |
| Equipo más goleador | /estadisticas/rendimiento-equipos/equipo-mas-goleador/ |
| Equipo que más ha encajado | /estadisticas/rendimiento-equipos/equipo-que-mas-ha-encajado/ |
| Goles | /estadisticas/metricas-campo/goles/ |
| Tarjetas totales | /estadisticas/metricas-campo/tarjetas-totales/ |
| Asistencia máxima del público | /estadisticas/metricas-campo/asistencia-maxima-del-publico/ |
| Fantasy | /fantasy/ |
| Jugada Fantasy | /fantasy/consejos-jugadas/jugada-fantasy/ |
| Team MVP | /fantasy/premios-y-mvp/team-mvp/ |
| MVP de la jornada | /fantasy/premios-y-mvp/mvp-de-la-jornada/ |
| Mejor entrenador | /fantasy/premios-y-mvp/mejor-entrenador/ |
| Aviso legal | /aviso-legal/ |
| Política de privacidad | /politica-de-privacidad/ |
| Política de cookies | /politica-de-cookies/ |

## SEO y documentación
- `public/sitemap.xml`: mapa XML con las URLs de la web.
- `public/robots.txt`: instrucciones de rastreo y ubicación del sitemap.
- `documentacion/diagrama-sitemap.md`: diagrama jerárquico con las URLs completas y las páginas legales.
- Las páginas HTML incluyen título y descripción propios, un único `<h1>` y enlaces internos terminados en `/`.
- `vite.config.js`: entradas multipágina configuradas en `build.rolldownOptions.input`.

## Reparto
- Dylan: Actualidad.
- Pablo: Estadísticas.
- David: Fantasy.

## Comandos
- `npm run dev`: iniciar el servidor de desarrollo.
- `npm run build`: compilar la web en `dist/`.
- `npm run preview`: ver la compilación en local.

**Nota:** Las páginas legales son plantillas académicas. Antes de publicar el sitio real hay que completar los datos del titular y adaptar los textos a los servicios, formularios, analítica y cookies que se utilicen.