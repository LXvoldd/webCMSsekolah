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
      // Custom plugin untuk mengarahkan /admin/* ke admin.html di dev server
      {
        name: 'admin-fallback',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            // Jika URL dimulai dengan /admin dan bukan file statis (tidak ada ekstensi)
            if (req.url.startsWith('/admin') && !req.url.match(/\.[a-zA-Z0-9]+$/)) {
              req.url = '/admin.html';
            }
            next();
          });
        }
      }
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