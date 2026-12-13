import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        laLiga: resolve(import.meta.dirname, 'la-liga/index.html'),
        calendarioJornadas: resolve(import.meta.dirname, 'calendario/jornadas/index.html'),
        lesiones: resolve(import.meta.dirname, 'actualidad/lesiones/index.html'),
        arbitraje: resolve(import.meta.dirname, 'noticias/arbitraje/index.html'),
        resultados: resolve(import.meta.dirname, 'resultados/index.html'),
        clasificacion: resolve(import.meta.dirname, 'clasificacion/index.html'),
        camisetas: resolve(import.meta.dirname, 'camisetas/index.html'),
        equipoMasGoleador: resolve(import.meta.dirname, 'estadisticas/goleadores/equipos/index.html'),
        golesContra: resolve(import.meta.dirname, 'estadisticas/goles-contra/index.html'),
        asistenciaEstadios: resolve(import.meta.dirname, 'estadisticas/asistencia-estadios/index.html'),
        goles: resolve(import.meta.dirname, 'estadisticas/goles/index.html'),
        tarjetas: resolve(import.meta.dirname, 'estadisticas/tarjetas/index.html'),
        jugadaFantasy: resolve(import.meta.dirname, 'fantasy/consejos-jugadas/index.html'),
        mvpJornada: resolve(import.meta.dirname, 'premios/mvp-jornada/index.html'),
        teamIdeal: resolve(import.meta.dirname, 'fantasy/team-ideal/index.html'),
        mejorEntrenador: resolve(import.meta.dirname, 'premios/mejor-entrenador/index.html'),
        seleccionesNacional: resolve(import.meta.dirname, 'selecciones/nacional/index.html'),
      },
    },
  },
})