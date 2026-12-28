import { defineConfig } from 'vite'
import { studySearchIndex } from './scripts/search-index.mjs'

export default defineConfig({
  base: '/cv/',
  plugins: [studySearchIndex()],
  server: {
    host: true
  }
})
