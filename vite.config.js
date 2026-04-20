import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Proxy Fake Store through the dev server so the browser only talks to localhost.
// This fixes many "Network Error" cases (CORS, school/corporate firewalls, etc.).
const fakeStoreProxy = {
  '/fakestore': {
    target: 'https://fakestoreapi.com',
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/fakestore/, ''),
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: fakeStoreProxy,
  },
  preview: {
    proxy: fakeStoreProxy,
  },
})
