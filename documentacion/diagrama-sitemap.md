# Diagrama del sitemap — ElGolDePrimera

Dominio: https://www.elgoldeprimera.com

```mermaid
flowchart TD
  INI["Inicio<br/>https://www.elgoldeprimera.com/"]
  INI --> ACT["Actualidad"]
  INI --> EST["Estadísticas"]
  INI --> FAN["Fantasy"]
  INI --> PRE["Premios"]
  INI --> OTR["Otras secciones"]
  ACT --> LIGA["La Liga<br/>https://www.elgoldeprimera.com/la-liga/"]
  ACT --> CAL["Calendario y jornadas<br/>https://www.elgoldeprimera.com/calendario/jornadas/"]
  ACT --> LES["Lesiones<br/>https://www.elgoldeprimera.com/actualidad/lesiones/"]
  ACT --> ARB["Arbitraje<br/>https://www.elgoldeprimera.com/noticias/arbitraje/"]
  EST --> GOLEQ["Equipos más goleadores<br/>https://www.elgoldeprimera.com/estadisticas/goleadores/equipos/"]
  EST --> GCON["Goles encajados<br/>https://www.elgoldeprimera.com/estadisticas/goles-contra/"]
  EST --> GOLES["Goles<br/>https://www.elgoldeprimera.com/estadisticas/goles/"]
  EST --> TAR["Tarjetas<br/>https://www.elgoldeprimera.com/estadisticas/tarjetas/"]
  EST --> ASIS["Asistencia a estadios<br/>https://www.elgoldeprimera.com/estadisticas/asistencia-estadios/"]
  FAN --> CONS["Consejos Fantasy<br/>https://www.elgoldeprimera.com/fantasy/consejos-jugadas/"]
  FAN --> IDEAL["Equipo ideal<br/>https://www.elgoldeprimera.com/fantasy/team-ideal/"]
  PRE --> MVP["MVP de jornada<br/>https://www.elgoldeprimera.com/premios/mvp-jornada/"]
  PRE --> ENT["Mejor entrenador<br/>https://www.elgoldeprimera.com/premios/mejor-entrenador/"]
  OTR --> CLA["Clasificación<br/>https://www.elgoldeprimera.com/clasificacion/"]
  OTR --> RES["Resultados<br/>https://www.elgoldeprimera.com/resultados/"]
  OTR --> CAM["Camisetas<br/>https://www.elgoldeprimera.com/camisetas/"]
  OTR --> SEL["Selección nacional<br/>https://www.elgoldeprimera.com/selecciones/nacional/"]
  INI --> LEG["Páginas legales"]
  LEG --> AV["Aviso legal<br/>https://www.elgoldeprimera.com/aviso-legal/"]
  LEG --> PRIV["Política de privacidad<br/>https://www.elgoldeprimera.com/politica-de-privacidad/"]
  LEG --> COOK["Política de cookies<br/>https://www.elgoldeprimera.com/politica-de-cookies/"]
```

El diagrama contiene las URLs completas y representa las 17 páginas de contenido, la portada y las tres páginas legales. La ruta de La Liga es `/la-liga/`, que coincide con la carpeta real del proyecto.
