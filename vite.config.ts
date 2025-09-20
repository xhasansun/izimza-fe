import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          // PrimeVue UI Library
          'primevue': ['primevue/config', 'primevue/button', 'primevue/card', 'primevue/inputtext', 'primevue/password', 'primevue/dropdown', 'primevue/toast', 'primevue/toastservice'],
          // Vue ecosystem
          'vue-vendor': ['vue', 'vue-router', 'pinia'],
          // Internationalization
          'i18n': ['vue-i18n'],
          // Form validation
          'validation': ['yup', '@vee-validate/yup', 'vee-validate'],
          // VueUse utilities
          'vueuse': ['@vueuse/core']
        }
      }
    }
  }
})
