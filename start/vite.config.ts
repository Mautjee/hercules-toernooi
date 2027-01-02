import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import tailwind from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  server: { host: '127.0.0.1', port: 3000, strictPort: true },
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwind(),
    tanstackStart(),
    nitro({
      routes: {
        '/designs': './src/retired-designs.ts',
        '/designs/index.html': './src/retired-designs.ts',
      },
    }),
    react(),
  ],
})
