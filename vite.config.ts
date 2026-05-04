import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const mockProducts = [
  { id: 1, name: 'Notebook 14"', price: 4599.9, active: true },
  { id: 2, name: 'Mouse Sem Fio', price: 129.5, active: true },
  { id: 3, name: 'Teclado Mecanico ABNT2', price: 389.0, active: true },
  { id: 4, name: 'Headset Descontinuado', price: 249.9, active: false },
  { id: 5, name: 'Monitor 27" 4K', price: 2199.0, active: true },
];

function mockApi(): Plugin {
  return {
    name: 'mock-api',
    configureServer(server) {
      server.middlewares.use('/api/products', (_req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(mockProducts));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), mockApi()],
});
