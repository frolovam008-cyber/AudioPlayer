import { defineConfig } from 'vite'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import path from 'path'


export default defineConfig({
   plugins: [
    createSvgIconsPlugin({
      // 📂 Папка с иконками
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      // Как будут формироваться id в спрайте
      symbolId: 'icon-[name]',
    }),
  ],
  server: {
    proxy: {
        '/api': {
      target: 'http://localhost:8000',
      changeOrigin: true
    }
    }
  }
});

