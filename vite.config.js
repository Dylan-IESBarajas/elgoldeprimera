import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),

        // Páginas principales de categoría
        actualidadHome: resolve(import.meta.dirname, 'actualidad/index.html'),
        estadisticasHome: resolve(import.meta.dirname, 'estadisticas/index.html'),
        fantasyHome: resolve(import.meta.dirname, 'fantasy/index.html'),

        // Categoría 1: Actualidad
        laLiga: resolve(import.meta.dirname, 'actualidad/competicion-y-resultados/la-liga/index.html'),
        calendarioJornadas: resolve(import.meta.dirname, 'actualidad/competicion-y-resultados/calendario-y-jornadas/index.html'),
        clasificacion: resolve(import.meta.dirname, 'actualidad/competicion-y-resultados/clasificacion/index.html'),
        lesiones: resolve(import.meta.dirname, 'actualidad/noticias-y-extra/lesiones/index.html'),
        arbitraje: resolve(import.meta.dirname, 'actualidad/noticias-y-extra/arbitraje/index.html'),
        camisetas: resolve(import.meta.dirname, 'actualidad/noticias-y-extra/camisetas/index.html'),
        seleccionNacional: resolve(import.meta.dirname, 'actualidad/noticias-y-extra/seleccion-nacional/index.html'),

        // Categoría 2: Estadísticas
        equipoMasGoleador: resolve(import.meta.dirname, 'estadisticas/rendimiento-equipos/equipo-mas-goleador/index.html'),
        equipoMasEncajado: resolve(import.meta.dirname, 'estadisticas/rendimiento-equipos/equipo-que-mas-ha-encajado/index.html'),
        goles: resolve(import.meta.dirname, 'estadisticas/metricas-campo/goles/index.html'),
        tarjetasTotales: resolve(import.meta.dirname, 'estadisticas/metricas-campo/tarjetas-totales/index.html'),
        asistenciaMaxima: resolve(import.meta.dirname, 'estadisticas/metricas-campo/asistencia-maxima-del-publico/index.html'),

        // Categoría 3: Fantasy
        jugadaFantasy: resolve(import.meta.dirname, 'fantasy/consejos-jugadas/jugada-fantasy/index.html'),
        teamMvp: resolve(import.meta.dirname, 'fantasy/premios-y-mvp/team-mvp/index.html'),
        mvpJornada: resolve(import.meta.dirname, 'fantasy/premios-y-mvp/mvp-de-la-jornada/index.html'),
        mejorEntrenador: resolve(import.meta.dirname, 'fantasy/premios-y-mvp/mejor-entrenador/index.html'),

        // Páginas legales
        avisoLegal: resolve(import.meta.dirname, 'aviso-legal/index.html'),
        politicaPrivacidad: resolve(import.meta.dirname, 'politica-de-privacidad/index.html'),
        politicaCookies: resolve(import.meta.dirname, 'politica-de-cookies/index.html'),
      },
    },
  },
})