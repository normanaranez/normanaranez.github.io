import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages note:
// This repo is a *user* site (normanaranez.github.io), served from the domain root,
// so base stays '/'. If you ever deploy to a *project* page such as
// https://normanaranez.github.io/portfolio/, set base: '/portfolio/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    // GridWise, Prism and the modals are split out with React.lazy, so the
    // only chunk over 500 kB is the grid demo, which loads when scrolled near.
    chunkSizeWarningLimit: 600,
  },
})
