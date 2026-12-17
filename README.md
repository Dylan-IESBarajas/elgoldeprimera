# ElGolDePrimera

Proyecto web multipágina con Vite y Tailwind CSS para la Fase II del módulo de SEO (1.º DAM).

## Integrantes
- Dylan
- Pablo
- David

## URLs y estructura de la web

Las URLs siguientes coinciden con las carpetas y los archivos `index.html` del proyecto. La página de La Liga utiliza `/la-liga/`.

| Página | URL |
|---|---|
| Portada | / |
| La Liga | /la-liga/ |
| Calendario y jornadas | /calendario/jornadas/ |
| Clasificación | /clasificacion/ |
| Lesiones | /actualidad/lesiones/ |
| Arbitraje | /noticias/arbitraje/ |
| Camisetas | /camisetas/ |
| Selección nacional | /selecciones/nacional/ |
| Equipos más goleadores | /estadisticas/goleadores/equipos/ |
| Goles encajados | /estadisticas/goles-contra/ |
| Goles | /estadisticas/goles/ |
| Tarjetas | /estadisticas/tarjetas/ |
| Asistencia a estadios | /estadisticas/asistencia-estadios/ |
| Consejos Fantasy | /fantasy/consejos-jugadas/ |
| Equipo ideal Fantasy | /fantasy/team-ideal/ |
| MVP de la jornada | /premios/mvp-jornada/ |
| Mejor entrenador | /premios/mejor-entrenador/ |
| Resultados | /resultados/ |
| Aviso legal | /aviso-legal/ |
| Política de privacidad | /politica-de-privacidad/ |
| Política de cookies | /politica-de-cookies/ |

## SEO y documentación
- `public/sitemap.xml`: mapa XML con las URLs de la web.
- `public/robots.txt`: instrucciones de rastreo y ubicación del sitemap.
- `documentacion/diagrama-sitemap.md`: diagrama jerárquico con las URLs completas y las páginas legales.
- Las páginas HTML incluyen título, descripción y URL canónica propios.
- `vite.config.js`: entradas multipágina, incluidas las páginas legales.

## Reparto
- Dylan: Actualidad.
- Pablo: Estadísticas.
- David: Fantasy.

## Comandos
- `npm run dev`: iniciar el servidor.
- `npm run build`: compilar la web.
- `npm run preview`: ver la compilación.

**Nota:** Las páginas legales son plantillas académicas. Antes de publicar el sitio real hay que completar los datos del titular y adaptar los textos a los servicios, formularios, analítica y cookies que se utilicen.
