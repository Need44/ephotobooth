/** @type {import('vite').UserConfig} */

import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default {
  // config options
  server : {
      host: "localhost",
      port: 10000,
  },
  plugins: [tailwindcss()],
}