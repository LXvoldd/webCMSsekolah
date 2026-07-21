import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig(({ command, mode }) => {
  // Deteksi build target dari environment variable
  const buildTarget = process.env.BUILD_TARGET || 'public';
  const isAdmin = buildTarget === 'admin';
  
  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
    build: {
      outDir: isAdmin ? 'dist-admin' : 'dist-public',
      rollupOptions: {
        input: isAdmin
          ? { admin: resolve(__dirname, 'admin.html') }
          : { main: resolve(__dirname, 'index.html') },
      },
    },
  };
});