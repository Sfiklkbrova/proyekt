import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server:{
    port:7989,
    allowedHosts:["proyekt.alakbarova.site"]
  },
  preview:{
    port:7989,
    host:true
  },
  plugins: [react()],
})
