import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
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
      },
    },
  },
})
