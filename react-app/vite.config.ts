import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The demo client key allows http://localhost:5174 only (with :4200 for the Angular app), so the port is fixed.
export default defineConfig({
  plugins: [react()],
  server: { port: 5174, strictPort: true },
  preview: { port: 5174, strictPort: true },
});
