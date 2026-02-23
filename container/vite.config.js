import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'container',
      remotes: {
        front_one: 'http://localhost:5001/assets/remoteEntry.js',
        front_two: 'http://localhost:5002/assets/remoteEntry.js',
      },
      exposes: {
        './eventBus': './src/eventBus.js',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  build: {
    target: 'esnext',
  },
})