import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
<<<<<<< HEAD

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
=======
        page1: resolve(import.meta.dirname, 'resultados/index.html'),
        page2: resolve(import.meta.dirname, 'selecciones/nacional/index.html'),
        page3: resolve(import.meta.dirname, 'actualidad/lesiones/index.html'),
        page4: resolve(import.meta.dirname, 'noticias/arbitraje/index.html'),
        page5: resolve(import.meta.dirname, 'camisetas/index.html'),
        page6: resolve(import.meta.dirname, 'clasificacion/index.html'),
        page7: resolve(import.meta.dirname, 'estadisticas/goleadores/equipos/index.html'),
        page8: resolve(import.meta.dirname, 'estadisticas/goles-contra/index.html'),
        page9: resolve(import.meta.dirname, 'estadisticas/goles/index.html'),
        page10: resolve(import.meta.dirname, 'estadisticas/tarjetas/index.html'),
        page11: resolve(import.meta.dirname, 'estadisticas/asistencia-estadios/index.html'),
        page12: resolve(import.meta.dirname, 'fantasy/consejos-jugadas/index.html'),
        page13: resolve(import.meta.dirname, 'fantasy/team-ideal/index.html'),
        page14: resolve(import.meta.dirname, 'premios/mvp-jornada/index.html'),
        page15: resolve(import.meta.dirname, 'premios/mejor-entrenador/index.html'),
        page16: resolve(import.meta.dirname, 'la-liga/index.html'),
        page17: resolve(import.meta.dirname, 'calendario/jornadas/index.html'),
        avisoLegal: resolve(import.meta.dirname, 'aviso-legal/index.html'),
        privacidad: resolve(import.meta.dirname, 'politica-de-privacidad/index.html'),
        cookies: resolve(import.meta.dirname, 'politica-de-cookies/index.html'),
>>>>>>> 54e48d3c10acb9ab1601fb52a29eb05bc55df299
      },
    },
  },
})
