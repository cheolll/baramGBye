import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub 저장소 이름
  base: '/BaramGBye/',

  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },

  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],

  server: {
    proxy: {
      '/api': {
        target: 'https://script.google.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api/, '/macros/s/AKfycbx0VRPy9UIGCjfqLLeYMJFXyhRNO1OFKLGrWjwDbw0UIcvWV3NSa6LTRQk1O-ec08Vv/exec')
      }
    }
  }
})

