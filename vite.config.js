import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        datalist: 'data_list.html',
        favorites: 'favorites.html',
        description: 'data_description.html',
      },
    },
  },
})